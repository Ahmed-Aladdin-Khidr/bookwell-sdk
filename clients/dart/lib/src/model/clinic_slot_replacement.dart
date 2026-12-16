//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_slot_replacement.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicSlotReplacement {
  /// Returns a new [ClinicSlotReplacement] instance.
  ClinicSlotReplacement({

    required  this.source_,

    required  this.appointmentId,

    required  this.confirmReplacement,

    required  this.confirmPhoneFollowUp,
  });

  @JsonKey(

    name: r'source',
    required: true,
    includeIfNull: false,
  )


  final ClinicSlotReplacementSource_Enum source_;



  @JsonKey(

    name: r'appointmentId',
    required: true,
    includeIfNull: false,
  )


  final String appointmentId;



  @JsonKey(

    name: r'confirmReplacement',
    required: true,
    includeIfNull: false,
  )


  final bool confirmReplacement;



  @JsonKey(

    name: r'confirmPhoneFollowUp',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPhoneFollowUp;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicSlotReplacement &&
      other.source_ == source_ &&
      other.appointmentId == appointmentId &&
      other.confirmReplacement == confirmReplacement &&
      other.confirmPhoneFollowUp == confirmPhoneFollowUp;

    @override
    int get hashCode =>
        source_.hashCode +
        appointmentId.hashCode +
        confirmReplacement.hashCode +
        confirmPhoneFollowUp.hashCode;

  factory ClinicSlotReplacement.fromJson(Map<String, dynamic> json) => _$ClinicSlotReplacementFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicSlotReplacementToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicSlotReplacementSource_Enum {
@JsonValue(r'patient')
patient(r'patient'),
@JsonValue(r'office')
office(r'office');

const ClinicSlotReplacementSource_Enum(this.value);

final String value;

@override
String toString() => value;
}
