# Beacon Schema

```txt
https://poseidat.org/schema/core/measurement/beacon.json#/properties/beacons/items
```

The state of a single beacon as received by the blackbox during the measurement interval

| Abstract            | Extensible | Status         | Identifiable | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                            |
| :------------------ | :--------- | :------------- | :----------- | :---------------- | :-------------------- | :------------------ | :------------------------------------------------------------------------------------ |
| Can be instantiated | No         | Unknown status | No           | Forbidden         | Forbidden             | none                | [gear-beacon.json*](schemas/core/measurement/gear-beacon.json "open original schema") |

## items Type

`object` ([Beacon](gear-beacon-properties-beacons-beacon.md))

# items Properties

| Property                    | Type      | Required | Nullable       | Defined by                                                                                                                    |
| :-------------------------- | :-------- | :------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| [id](#id)                   | `string`  | Optional | cannot be null | [Beacon](beacon-properties-id.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/id")                   |
| [pos](#pos)                 | `string`  | Optional | cannot be null | [Beacon](beacon-properties-pos.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/pos")                 |
| [signal](#signal)           | `boolean` | Required | cannot be null | [Beacon](beacon-properties-signal.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/signal")           |
| [battery_soc](#battery_soc) | `number`  | Optional | cannot be null | [Beacon](beacon-properties-battery_soc.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/battery_soc") |
| [rssi](#rssi)               | `number`  | Optional | cannot be null | [Beacon](beacon-properties-rssi.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/rssi")               |
| [tamper](#tamper)           | `boolean` | Optional | cannot be null | [Beacon](beacon-properties-tamper.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/tamper")           |

## id

The unique identifier of the beacon, usually its Bluetooth MAC address. Example: D5:60:D3:A5:84:2F

`id`

*   is optional

*   Type: `string`

*   cannot be null

*   defined in: [Beacon](beacon-properties-id.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/id")

### id Type

`string`

## pos

Where the beacon is mounted, as reported by the blackbox: controle for the control beacon on board, otherwise the end of the gear (boeg = bow, brug = bridge) and its side (bakboord = port, stuurboord = starboard). Example: controle, boeg_bakboord, brug_bakboord, boeg_stuurboord, brug_stuurboord

`pos`

*   is optional

*   Type: `string`

*   cannot be null

*   defined in: [Beacon](beacon-properties-pos.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/pos")

### pos Type

`string`

## signal

Indicates the beacon was received by the blackbox during the measurement interval. A gear beacon under water is not received, so a gear is in the water when none of its beacons is received

`signal`

*   is required

*   Type: `boolean`

*   cannot be null

*   defined in: [Beacon](beacon-properties-signal.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/signal")

### signal Type

`boolean`

## battery_soc

The battery state of charge in percent. Only known while the beacon is received

`battery_soc`

*   is optional

*   Type: `number`

*   cannot be null

*   defined in: [Beacon](beacon-properties-battery_soc.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/battery_soc")

### battery_soc Type

`number`

### battery_soc Constraints

**maximum**: the value of this number must smaller than or equal to: `100`

**minimum**: the value of this number must greater than or equal to: `0`

## rssi

The received signal strength in dBm

`rssi`

*   is optional

*   Type: `number`

*   cannot be null

*   defined in: [Beacon](beacon-properties-rssi.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/rssi")

### rssi Type

`number`

## tamper

Indicates the tamper seal of the beacon is open. Only known while the beacon is received

`tamper`

*   is optional

*   Type: `boolean`

*   cannot be null

*   defined in: [Beacon](beacon-properties-tamper.md "https://poseidat.org/schema/core/measurement/beacon.json#/properties/tamper")

### tamper Type

`boolean`
