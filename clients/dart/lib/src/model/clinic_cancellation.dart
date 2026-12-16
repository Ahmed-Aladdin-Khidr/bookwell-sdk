//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_cancellation.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicCancellation {
  /// Returns a new [ClinicCancellation] instance.
  ClinicCancellation({

    required  this.reason,

    required  this.at,

    required  this.phoneFollowUpRequired,
  });

  @JsonKey(

    name: r'reason',
    required: true,
    includeIfNull: false,
  )


  final ClinicCancellationReasonEnum reason;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'at',
    required: true,
    includeIfNull: false,
  )


  final int at;



  @JsonKey(

    name: r'phoneFollowUpRequired',
    required: true,
    includeIfNull: false,
  )


  final bool phoneFollowUpRequired;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicCancellation &&
      other.reason == reason &&
      other.at == at &&
      other.phoneFollowUpRequired == phoneFollowUpRequired;

    @override
    int get hashCode =>
        reason.hashCode +
        at.hashCode +
        phoneFollowUpRequired.hashCode;

  factory ClinicCancellation.fromJson(Map<String, dynamic> json) => _$ClinicCancellationFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicCancellationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicCancellationReasonEnum {
@JsonValue(r'clinic_rejected')
clinicRejected(r'clinic_rejected'),
@JsonValue(r'slot_reassigned')
slotReassigned(r'slot_reassigned');

const ClinicCancellationReasonEnum(this.value);

final String value;

@override
String toString() => value;
}
