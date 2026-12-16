//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/appointment_practitioner.dart';
import 'package:bookwell_sdk/src/model/clinic_patient_contact.dart';
import 'package:bookwell_sdk/src/model/clinic_cancellation.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'office_appointment.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class OfficeAppointment {
  /// Returns a new [OfficeAppointment] instance.
  OfficeAppointment({

    required  this.id,

    required  this.clinicId,

    required  this.slotId,

    required  this.source_,

    required  this.contact,

    required  this.practitioner,

    required  this.startsAt,

    required  this.endsAt,

    required  this.timezone,

    required  this.status,

    required  this.bookingConfirmedAt,

    required  this.checkedInAt,

     this.queueRank,

    required  this.canManageConsultation,

     this.cancellation,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'slotId',
    required: true,
    includeIfNull: false,
  )


  final String slotId;



  @JsonKey(

    name: r'source',
    required: true,
    includeIfNull: false,
  )


  final OfficeAppointmentSource_Enum source_;



  @JsonKey(

    name: r'contact',
    required: true,
    includeIfNull: false,
  )


  final ClinicPatientContact contact;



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

    name: r'timezone',
    required: true,
    includeIfNull: false,
  )


  final String timezone;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final OfficeAppointmentStatusEnum status;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'bookingConfirmedAt',
    required: true,
    includeIfNull: true,
  )


  final int? bookingConfirmedAt;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'checkedInAt',
    required: true,
    includeIfNull: true,
  )


  final int? checkedInAt;



          // minimum: -9007199254740991
          // maximum: 9007199254740991
  @JsonKey(

    name: r'queueRank',
    required: false,
    includeIfNull: false,
  )


  final int? queueRank;



  @JsonKey(

    name: r'canManageConsultation',
    required: true,
    includeIfNull: false,
  )


  final bool canManageConsultation;



  @JsonKey(

    name: r'cancellation',
    required: false,
    includeIfNull: false,
  )


  final ClinicCancellation? cancellation;





    @override
    bool operator ==(Object other) => identical(this, other) || other is OfficeAppointment &&
      other.id == id &&
      other.clinicId == clinicId &&
      other.slotId == slotId &&
      other.source_ == source_ &&
      other.contact == contact &&
      other.practitioner == practitioner &&
      other.startsAt == startsAt &&
      other.endsAt == endsAt &&
      other.timezone == timezone &&
      other.status == status &&
      other.bookingConfirmedAt == bookingConfirmedAt &&
      other.checkedInAt == checkedInAt &&
      other.queueRank == queueRank &&
      other.canManageConsultation == canManageConsultation &&
      other.cancellation == cancellation;

    @override
    int get hashCode =>
        id.hashCode +
        clinicId.hashCode +
        slotId.hashCode +
        source_.hashCode +
        contact.hashCode +
        practitioner.hashCode +
        startsAt.hashCode +
        endsAt.hashCode +
        timezone.hashCode +
        status.hashCode +
        (bookingConfirmedAt == null ? 0 : bookingConfirmedAt.hashCode) +
        (checkedInAt == null ? 0 : checkedInAt.hashCode) +
        (queueRank == null ? 0 : queueRank.hashCode) +
        canManageConsultation.hashCode +
        cancellation.hashCode;

  factory OfficeAppointment.fromJson(Map<String, dynamic> json) => _$OfficeAppointmentFromJson(json);

  Map<String, dynamic> toJson() => _$OfficeAppointmentToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum OfficeAppointmentSource_Enum {
@JsonValue(r'office')
office(r'office'),
@JsonValue(r'walk_in')
walkIn(r'walk_in');

const OfficeAppointmentSource_Enum(this.value);

final String value;

@override
String toString() => value;
}


enum OfficeAppointmentStatusEnum {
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

const OfficeAppointmentStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
