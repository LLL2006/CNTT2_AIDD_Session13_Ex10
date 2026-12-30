export function parseMinCapacity(input) {
  const trimmed = String(input ?? '').trim();
  if (trimmed === '') {
    return {valid: true, minCapacity: null, error: ''};
  }

  if (!/^\d+$/.test(trimmed)) {
    return {
      valid: false,
      minCapacity: null,
      error: 'Số người dự họp phải là số nguyên dương (ví dụ: 8).',
    };
  }

  const parsed = Number(trimmed);
  if (parsed <= 0 || !Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      minCapacity: null,
      error: 'Số người dự họp phải là số nguyên dương hợp lệ (ví dụ: 8).',
    };
  }

  return {valid: true, minCapacity: parsed, error: ''};
}

export function filterRoomsByCapacity(rooms, minCapacity) {
  if (minCapacity === null || minCapacity === undefined) {
    return rooms;
  }
  return rooms.filter((room) => Number(room.capacity) >= minCapacity);
}
