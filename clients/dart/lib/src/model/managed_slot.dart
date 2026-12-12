//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'managed_slot.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ManagedSlot {
  /// Returns a new [ManagedSlot] instance.
  ManagedSlot({

    required  this.id,

    required  this.publicName,

    required  this.publicNameAr,

    required  this.startsAt,

    required  this.endsAt,

    required  this.kind,

    required  this.practitionerId,

    required  this.status,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



  @JsonKey(

    name: r'publicName',
    required: true,
    includeIfNull: false,
  )


  final String publicName;



  @JsonKey(

    name: r'publicNameAr',
    required: true,
    includeIfNull: false,
  )


  final String publicNameAr;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'startsAt',
    required: true,
    includeIfNull: false,
  )


  final int startsAt;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'endsAt',
    required: true,
    includeIfNull: false,
  )


  final int endsAt;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final ManagedSlotKindEnum kind;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'practitionerId',
    required: true,
    includeIfNull: false,
  )


  final int practitionerId;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final ManagedSlotStatusEnum status;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ManagedSlot &&
      other.id == id &&
      other.publicName == publicName &&
      other.publicNameAr == publicNameAr &&
      other.startsAt == startsAt &&
      other.endsAt == endsAt &&
      other.kind == kind &&
      other.practitionerId == practitionerId &&
      other.status == status;

    @override
    int get hashCode =>
        id.hashCode +
        publicName.hashCode +
        publicNameAr.hashCode +
        startsAt.hashCode +
        endsAt.hashCode +
        kind.hashCode +
        practitionerId.hashCode +
        status.hashCode;

  factory ManagedSlot.fromJson(Map<String, dynamic> json) => _$ManagedSlotFromJson(json);

  Map<String, dynamic> toJson() => _$ManagedSlotToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ManagedSlotKindEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'video')
video(r'video');

const ManagedSlotKindEnum(this.value);

final String value;

@override
String toString() => value;
}


enum ManagedSlotStatusEnum {
@JsonValue(r'open')
open(r'open'),
@JsonValue(r'booked')
booked(r'booked'),
@JsonValue(r'cancelled')
cancelled(r'cancelled');

const ManagedSlotStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
