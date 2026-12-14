const topicIds = new Set(Array.from({ length: 11 }, (_, index) => index + 1));

export function validateQuickscan(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Ongeldige inzending.' };
  }

  const processName = typeof input.processName === 'string' ? input.processName.trim() : '';
  const horaReference = input.horaReference == null
    ? ''
    : typeof input.horaReference === 'string'
      ? input.horaReference.trim()
      : null;

  if (!processName || processName.length > 100) {
    return { error: 'Vul een procesnaam van maximaal 100 tekens in.' };
  }
  if (horaReference === null || horaReference.length > 100) {
    return { error: 'De HORA-referentie mag maximaal 100 tekens bevatten.' };
  }
  if (!Array.isArray(input.items) || input.items.length !== topicIds.size) {
    return { error: 'Een quickscan moet antwoorden voor alle 11 thema’s bevatten.' };
  }

  const seenTopicIds = new Set();
  const items = [];
  for (const item of input.items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { error: 'Een thema-antwoord heeft een ongeldig formaat.' };
    }
    if (!Number.isInteger(item.topicId) || !topicIds.has(item.topicId) || seenTopicIds.has(item.topicId)) {
      return { error: 'Een thema ontbreekt of komt meer dan één keer voor.' };
    }
    if (!Number.isInteger(item.chance) || item.chance < 1 || item.chance > 3) {
      return { error: 'Kans moet een getal van 1 tot en met 3 zijn.' };
    }
    if (!Number.isInteger(item.consequence) || item.consequence < 1 || item.consequence > 3) {
      return { error: 'Gevolg moet een getal van 1 tot en met 3 zijn.' };
    }
    seenTopicIds.add(item.topicId);
    items.push({
      topicId: item.topicId,
      chance: item.chance,
      consequence: item.consequence
    });
  }

  return {
    value: {
      horaReference: horaReference || null,
      processName,
      items
    }
  };
}
