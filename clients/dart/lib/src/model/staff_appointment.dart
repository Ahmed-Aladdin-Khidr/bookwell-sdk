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

     this.canApproveBooking,

     this.canManageConsultation,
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



      /// Current owner or office-assistant permission for a pending request. Missing means false; the server always rechecks before deciding.
  @JsonKey(

    name: r'canApproveBooking',
    required: false,
    includeIfNull: false,
  )


  final bool? canApproveBooking;



      /// Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions.
  @JsonKey(

    name: r'canManageConsultation',
    required: false,
    includeIfNull: false,
  )


  final bool? canManageConsultation;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffAppointment &&
      other.appointment == appointment &&
      other.patient == patient &&
      other.canApproveBooking == canApproveBooking &&
      other.canManageConsultation == canManageConsultation;

    @override
    int get hashCode =>
        appointment.hashCode +
        patient.hashCode +
        canApproveBooking.hashCode +
        canManageConsultation.hashCode;

  factory StaffAppointment.fromJson(Map<String, dynamic> json) => _$StaffAppointmentFromJson(json);

  Map<String, dynamic> toJson() => _$StaffAppointmentToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
