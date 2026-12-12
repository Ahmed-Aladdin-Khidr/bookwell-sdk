//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/patient_appointment.dart';
import 'package:bookwell_sdk/src/model/appointment_patient_contact.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_appointment.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffAppointment {
  /// Returns a new [StaffAppointment] instance.
  StaffAppointment({

    required  this.appointment,

    required  this.patient,
  });

  @JsonKey(

    name: r'appointment',
    required: true,
    includeIfNull: false,
  )


  final PatientAppointment appointment;



  @JsonKey(

    name: r'patient',
    required: true,
    includeIfNull: false,
  )


  final AppointmentPatientContact patient;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffAppointment &&
      other.appointment == appointment &&
      other.patient == patient;

    @override
    int get hashCode =>
        appointment.hashCode +
        patient.hashCode;

  factory StaffAppointment.fromJson(Map<String, dynamic> json) => _$StaffAppointmentFromJson(json);

  Map<String, dynamic> toJson() => _$StaffAppointmentToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
