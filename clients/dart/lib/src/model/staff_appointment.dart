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

     this.canManageConsultation,

     this.canConfirmBooking,

     this.canRejectBooking,

     this.queueRank,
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



      /// Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions.
  @JsonKey(

    name: r'canManageConsultation',
    required: false,
    includeIfNull: false,
  )


  final bool? canManageConsultation;



      /// Current owner/office-assistant capability hint; server rechecks all writes.
  @JsonKey(

    name: r'canConfirmBooking',
    required: false,
    includeIfNull: false,
  )


  final bool? canConfirmBooking;



  @JsonKey(

    name: r'canRejectBooking',
    required: false,
    includeIfNull: false,
  )


  final bool? canRejectBooking;



          // minimum: -9007199254740991
          // maximum: 9007199254740991
  @JsonKey(

    name: r'queueRank',
    required: false,
    includeIfNull: false,
  )


  final int? queueRank;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffAppointment &&
      other.appointment == appointment &&
      other.patient == patient &&
      other.canManageConsultation == canManageConsultation &&
      other.canConfirmBooking == canConfirmBooking &&
      other.canRejectBooking == canRejectBooking &&
      other.queueRank == queueRank;

    @override
    int get hashCode =>
        appointment.hashCode +
        patient.hashCode +
        canManageConsultation.hashCode +
        canConfirmBooking.hashCode +
        canRejectBooking.hashCode +
        (queueRank == null ? 0 : queueRank.hashCode);

  factory StaffAppointment.fromJson(Map<String, dynamic> json) => _$StaffAppointmentFromJson(json);

  Map<String, dynamic> toJson() => _$StaffAppointmentToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
