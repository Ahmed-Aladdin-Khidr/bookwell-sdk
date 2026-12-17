//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_booking_rejection.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicBookingRejection {
  /// Returns a new [ClinicBookingRejection] instance.
  ClinicBookingRejection({

    required  this.confirmPhoneFollowUp,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmPhoneFollowUp',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPhoneFollowUp;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicBookingRejection &&
      other.confirmPhoneFollowUp == confirmPhoneFollowUp &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmPhoneFollowUp.hashCode +
        requestId.hashCode;

  factory ClinicBookingRejection.fromJson(Map<String, dynamic> json) => _$ClinicBookingRejectionFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicBookingRejectionToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
