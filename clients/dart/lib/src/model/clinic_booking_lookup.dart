//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/office_appointment.dart';
import 'package:bookwell_sdk/src/model/staff_appointment.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_booking_lookup.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicBookingLookup {
  /// Returns a new [ClinicBookingLookup] instance.
  ClinicBookingLookup({

    required  this.appointments,

    required  this.officeAppointments,

    required  this.truncated,
  });

  @JsonKey(

    name: r'appointments',
    required: true,
    includeIfNull: false,
  )


  final List<StaffAppointment> appointments;



  @JsonKey(

    name: r'officeAppointments',
    required: true,
    includeIfNull: false,
  )


  final List<OfficeAppointment> officeAppointments;



  @JsonKey(

    name: r'truncated',
    required: true,
    includeIfNull: false,
  )


  final bool truncated;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicBookingLookup &&
      other.appointments == appointments &&
      other.officeAppointments == officeAppointments &&
      other.truncated == truncated;

    @override
    int get hashCode =>
        appointments.hashCode +
        officeAppointments.hashCode +
        truncated.hashCode;

  factory ClinicBookingLookup.fromJson(Map<String, dynamic> json) => _$ClinicBookingLookupFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicBookingLookupToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
