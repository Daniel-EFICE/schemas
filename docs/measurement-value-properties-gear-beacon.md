# Gear beacon Schema

```txt
https://poseidat.org/schema/core/measurement/gear-beacon.json#/properties/gear_beacon
```

One measurement interval of a blackbox: the vessel position as determined by the blackbox and the state of every beacon it listens to, the control beacon on board and the beacons on the fishing gear

| Abstract            | Extensible | Status         | Identifiable | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                        |
| :------------------ | :--------- | :------------- | :----------- | :---------------- | :-------------------- | :------------------ | :------------------------------------------------------------------------------------------------ |
| Can be instantiated | No         | Unknown status | No           | Forbidden         | Forbidden             | none                | [measurement-value.json*](schemas/core/measurement/measurement-value.json "open original schema") |

## gear_beacon Type

`object` ([Gear beacon](measurement-value-properties-gear-beacon.md))

# gear_beacon Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                           |
| :-------------------- | :------- | :------- | :------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| [position](#position) | `object` | Optional | cannot be null | [Gear beacon](trip-entry-properties-position.md "https://poseidat.org/schema/core/measurement/position.json#/properties/position")   |
| [beacons](#beacons)   | `array`  | Required | cannot be null | [Gear beacon](gear-beacon-properties-beacons.md "https://poseidat.org/schema/core/measurement/gear-beacon.json#/properties/beacons") |

## position

A navigational position that can be used in an entry

`position`

*   is optional

*   Type: `object` ([Position](trip-entry-properties-position.md))

*   cannot be null

*   defined in: [Gear beacon](trip-entry-properties-position.md "https://poseidat.org/schema/core/measurement/position.json#/properties/position")

### position Type

`object` ([Position](trip-entry-properties-position.md))

## beacons

The beacons of the blackbox, one item per beacon. Where a beacon is mounted is given by its pos, for example controle for the control beacon on board or boeg_bakboord for the beacon at the bow end of the port side gear

`beacons`

*   is required

*   Type: `object[]` ([Beacon](gear-beacon-properties-beacons-beacon.md))

*   cannot be null

*   defined in: [Gear beacon](gear-beacon-properties-beacons.md "https://poseidat.org/schema/core/measurement/gear-beacon.json#/properties/beacons")

### beacons Type

`object[]` ([Beacon](gear-beacon-properties-beacons-beacon.md))
