//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/appointment_practitioner.dart';
import 'package:bookwell_sdk/src/model/clinic_cancellation.dart';
import 'package:bookwell_sdk/src/model/appointment_clinic.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'patient_appointment.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PatientAppointment {
  /// Returns a new [PatientAppointment] instance.
  PatientAppointment({

    required  this.id,

    required  this.slotId,

    required  this.clinic,

    required  this.practitioner,

    required  this.startsAt,

    required  this.endsAt,

    required  this.kind,

    required  this.status,

     this.arrivalRequestedAt,

     this.checkedInAt,

    required  this.practitionerAvailable,

     this.bookingConfirmedAt,

     this.cancellation,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



  @JsonKey(

    name: r'slotId',
    required: true,
    includeIfNull: false,
  )


  final String slotId;



  @JsonKey(

    name: r'clinic',
    required: true,
    includeIfNull: false,
  )


  final AppointmentClinic clinic;



  @JsonKey(

    name: r'practitioner',
    required: true,
    includeIfNull: false,
  )


  final AppointmentPractitioner practitioner;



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


  final PatientAppointmentKindEnum kind;



      /// Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.
  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final PatientAppointmentStatusEnum status;



      /// First patient arrival request; optional for pre-arrival API compatibility.
          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'arrivalRequestedAt',
    required: false,
    includeIfNull: false,
  )


  final int? arrivalRequestedAt;



      /// First staff-confirmed physical arrival; optional for pre-arrival API compatibility.
          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'checkedInAt',
    required: false,
    includeIfNull: false,
  )


  final int? checkedInAt;



      /// Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared.
  @JsonKey(

    name: r'practitionerAvailable',
    required: true,
    includeIfNull: false,
  )


  final bool practitionerAvailable;



      /// First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation.
          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'bookingConfirmedAt',
    required: false,
    includeIfNull: false,
  )


  final int? bookingConfirmedAt;



  @JsonKey(

    name: r'cancellation',
    required: false,
    includeIfNull: false,
  )


  final ClinicCancellation? cancellation;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PatientAppointment &&
      other.id == id &&
      other.slotId == slotId &&
      other.clinic == clinic &&
      other.practitioner == practitioner &&
      other.startsAt == startsAt &&
      other.endsAt == endsAt &&
      other.kind == kind &&
      other.status == status &&
      other.arrivalRequestedAt == arrivalRequestedAt &&
      other.checkedInAt == checkedInAt &&
      other.practitionerAvailable == practitionerAvailable &&
      other.bookingConfirmedAt == bookingConfirmedAt &&
      other.cancellation == cancellation;

    @override
    int get hashCode =>
        id.hashCode +
        slotId.hashCode +
        clinic.hashCode +
        practitioner.hashCode +
        startsAt.hashCode +
        endsAt.hashCode +
        kind.hashCode +
        status.hashCode +
        (arrivalRequestedAt == null ? 0 : arrivalRequestedAt.hashCode) +
        (checkedInAt == null ? 0 : checkedInAt.hashCode) +
        practitionerAvailable.hashCode +
        (bookingConfirmedAt == null ? 0 : bookingConfirmedAt.hashCode) +
        cancellation.hashCode;

  factory PatientAppointment.fromJson(Map<String, dynamic> json) => _$PatientAppointmentFromJson(json);

  Map<String, dynamic> toJson() => _$PatientAppointmentToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PatientAppointmentKindEnum {
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'video')
video(r'video');

const PatientAppointmentKindEnum(this.value);

final String value;

@override
String toString() => value;
}


/// Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.
enum PatientAppointmentStatusEnum {
@JsonValue(r'scheduled')
scheduled(r'scheduled'),
@JsonValue(r'checked_in')
checkedIn(r'checked_in'),
@JsonValue(r'in_consultation')
inConsultation(r'in_consultation'),
@JsonValue(r'completed')
completed(r'completed'),
@JsonValue(r'cancelled')
cancelled(r'cancelled'),
@JsonValue(r'no_show')
noShow(r'no_show');

const PatientAppointmentStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
