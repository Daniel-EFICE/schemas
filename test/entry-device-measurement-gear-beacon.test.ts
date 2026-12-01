import { v4 } from 'uuid';
import { DeviceMeasurementEntry } from '../src/index';
import { IEntryDeviceMeasurement, IMeasurementGearBeacon } from '../src/schema-types';

const entryWith = (gear_beacon: IMeasurementGearBeacon, minute = '2026-09-07T15:29:00Z'): IEntryDeviceMeasurement => ({
  journal_id: v4(),
  entry_id: v4(),
  entry_type: 'device-measurement',
  entry_datetime: minute,
  revision: minute,
  immutable: true,
  device_id: '2600401020',
  value: {
    type: 'GEAR_BEACON',
    gear_beacon,
  },
});

describe('DeviceMeasurementEntry (GEAR_BEACON)', () => {

  test('Validating a GEAR_BEACON measurement while sailing should succeed', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      position: { latitude: 53.07982718, longitude: 5.28917616, speed_over_ground: 0.8422, course_made_good: 102.48024 },
      beacons: [
        { id: 'CD:A9:EA:01:7F:85', pos: 'controle', signal: true, battery_soc: 98.2, rssi: -65.3, tamper: true },
        { id: 'D6:A3:B3:2F:2D:B8', pos: 'boeg_bakboord', signal: true, battery_soc: 99, rssi: -91, tamper: false },
        { id: 'E8:C4:88:E0:28:A8', pos: 'brug_bakboord', signal: true, battery_soc: 96.625, rssi: -88.25, tamper: false },
        { id: 'D3:E2:64:85:02:A9', pos: 'boeg_stuurboord', signal: true, battery_soc: 100, rssi: -93, tamper: false },
        { id: 'D0:9D:FF:F0:D4:39', pos: 'brug_stuurboord', signal: true, battery_soc: 99, rssi: -85, tamper: false },
      ],
    }));

    const validationErrors = entry.validate();
    expect(validationErrors).toBeDefined();
    expect(validationErrors.length).toEqual(0);
  });

  test('Validating a GEAR_BEACON measurement while fishing should succeed', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      position: { latitude: 53.0977972, longitude: 5.29859622, speed_over_ground: 1.51, course_made_good: 9.3 },
      beacons: [
        { id: 'CD:A9:EA:01:7F:85', pos: 'controle', signal: true, battery_soc: 98, tamper: true },
        { id: 'D6:A3:B3:2F:2D:B8', pos: 'boeg_bakboord', signal: false },
        { id: 'E8:C4:88:E0:28:A8', pos: 'brug_bakboord', signal: false },
        { id: 'D3:E2:64:85:02:A9', pos: 'boeg_stuurboord', signal: false },
        { id: 'D0:9D:FF:F0:D4:39', pos: 'brug_stuurboord', signal: false },
      ],
    }, '2026-09-07T15:47:00Z'));

    const validationErrors = entry.validate();
    expect(validationErrors).toBeDefined();
    expect(validationErrors.length).toEqual(0);
  });

  test('Validating a GEAR_BEACON measurement without a position should succeed', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      beacons: [{ id: 'D5:60:D3:A5:84:2F', signal: true, battery_soc: 96, tamper: false }],
    }));

    const validationErrors = entry.validate();
    expect(validationErrors.length).toEqual(0);
  });

  test('Validating a GEAR_BEACON measurement with a position without coordinates should fail', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      position: { speed_over_ground: 1.51 } as never,
      beacons: [],
    }));

    const validationErrors = entry.validate();
    expect(validationErrors.some((e) => e.message === "must have required property 'latitude'")).toBe(true);
  });

  test('Validating a GEAR_BEACON measurement without beacons should fail', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      position: { latitude: 53.07982718, longitude: 5.28917616 },
    } as IMeasurementGearBeacon));

    const validationErrors = entry.validate();
    expect(validationErrors.some((e) => e.message === "must have required property 'beacons'")).toBe(true);
  });

  test('Validating a GEAR_BEACON measurement with nested gear arrays should fail', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      beacons: [[{ id: 'D6:A3:B3:2F:2D:B8', signal: true }] as never],
    }));

    const validationErrors = entry.validate();
    expect(validationErrors.some((e) => e.instancePath === '/value/gear_beacon/beacons/0' && e.message === 'must be object')).toBe(true);
  });

  test('Validating a beacon without its signal state should fail', () => {
    const entry = new DeviceMeasurementEntry(entryWith({
      beacons: [{ id: 'D5:60:D3:A5:84:2F', battery_soc: 96 } as never],
    }));

    const validationErrors = entry.validate();
    expect(validationErrors.some((e) => e.message === "must have required property 'signal'")).toBe(true);
  });

});
