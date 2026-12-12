//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'public_slot.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PublicSlot {
  /// Returns a new [PublicSlot] instance.
  PublicSlot({

    required  this.id,

    required  this.publicName,

    required  this.publicNameAr,

    required  this.startsAt,

    required  this.endsAt,

    required  this.kind,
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


  final PublicSlotKindEnum kind;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PublicSlot &&
      other.id == id &&
      other.publicName == publicName &&
      other.publicNameAr == publicNameAr &&
      other.startsAt == startsAt &&
      other.endsAt == endsAt &&
      other.kind == kind;

    @override
    int get hashCode =>
        id.hashCode +
        publicName.hashCode +
        publicNameAr.hashCode +
        startsAt.hashCode +
        endsAt.hashCode +
        kind.hashCode;

  factory PublicSlot.fromJson(Map<String, dynamic> json) => _$PublicSlotFromJson(json);

  Map<String, dynamic> toJson() => _$PublicSlotToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PublicSlotKindEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'video')
video(r'video');

const PublicSlotKindEnum(this.value);

final String value;

@override
String toString() => value;
}
