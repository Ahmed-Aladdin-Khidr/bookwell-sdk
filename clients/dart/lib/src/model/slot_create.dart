//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'slot_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class SlotCreate {
  /// Returns a new [SlotCreate] instance.
  SlotCreate({

    required  this.practitionerId,

    required  this.publicName,

    required  this.publicNameAr,

    required  this.startsAt,

    required  this.durationMinutes,

    required  this.kind,

    required  this.confirmPublic,

    required  this.requestId,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'practitionerId',
    required: true,
    includeIfNull: false,
  )


  final int practitionerId;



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



          // minimum: 5
          // maximum: 180
  @JsonKey(

    name: r'durationMinutes',
    required: true,
    includeIfNull: false,
  )


  final int durationMinutes;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final SlotCreateKindEnum kind;



  @JsonKey(

    name: r'confirmPublic',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPublic;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is SlotCreate &&
      other.practitionerId == practitionerId &&
      other.publicName == publicName &&
      other.publicNameAr == publicNameAr &&
      other.startsAt == startsAt &&
      other.durationMinutes == durationMinutes &&
      other.kind == kind &&
      other.confirmPublic == confirmPublic &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        practitionerId.hashCode +
        publicName.hashCode +
        publicNameAr.hashCode +
        startsAt.hashCode +
        durationMinutes.hashCode +
        kind.hashCode +
        confirmPublic.hashCode +
        requestId.hashCode;

  factory SlotCreate.fromJson(Map<String, dynamic> json) => _$SlotCreateFromJson(json);

  Map<String, dynamic> toJson() => _$SlotCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum SlotCreateKindEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'video')
video(r'video');

const SlotCreateKindEnum(this.value);

final String value;

@override
String toString() => value;
}
