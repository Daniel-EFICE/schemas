# Untitled number in Beacon Schema

```txt
https://poseidat.org/schema/core/measurement/beacon.json#/properties/battery_soc
```

The battery state of charge in percent. Only known while the beacon is received

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                  |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :-------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [beacon.json*](schemas/core/measurement/beacon.json "open original schema") |

## battery_soc Type

`number`

## battery_soc Constraints

**maximum**: the value of this number must smaller than or equal to: `100`

**minimum**: the value of this number must greater than or equal to: `0`
