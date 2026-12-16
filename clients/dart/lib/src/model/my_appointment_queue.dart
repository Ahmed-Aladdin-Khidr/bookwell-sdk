//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/clinic_queue.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'my_appointment_queue.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class MyAppointmentQueue {
  /// Returns a new [MyAppointmentQueue] instance.
  MyAppointmentQueue({

    required  this.queue,

    required  this.status,

    required  this.position,

    required  this.practitionerAvailable,

    required  this.clinicianInConsultation,

    required  this.isCurrentClinicDay,
  });

  @JsonKey(

    name: r'queue',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueue queue;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final MyAppointmentQueueStatusEnum status;



      /// Own one-based position in the assigned clinician queue only; null before check-in, outside the appointment day, on handover, after start or in any terminal state.
          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'position',
    required: true,
    includeIfNull: true,
  )


  final int? position;



  @JsonKey(

    name: r'practitionerAvailable',
    required: true,
    includeIfNull: false,
  )


  final bool practitionerAvailable;



      /// Whether the assigned clinician is currently with a patient; never an identity or consultation record.
  @JsonKey(

    name: r'clinicianInConsultation',
    required: true,
    includeIfNull: false,
  )


  final bool clinicianInConsultation;



  @JsonKey(

    name: r'isCurrentClinicDay',
    required: true,
    includeIfNull: false,
  )


  final bool isCurrentClinicDay;





    @override
    bool operator ==(Object other) => identical(this, other) || other is MyAppointmentQueue &&
      other.queue == queue &&
      other.status == status &&
      other.position == position &&
      other.practitionerAvailable == practitionerAvailable &&
      other.clinicianInConsultation == clinicianInConsultation &&
      other.isCurrentClinicDay == isCurrentClinicDay;

    @override
    int get hashCode =>
        queue.hashCode +
        status.hashCode +
        (position == null ? 0 : position.hashCode) +
        practitionerAvailable.hashCode +
        clinicianInConsultation.hashCode +
        isCurrentClinicDay.hashCode;

  factory MyAppointmentQueue.fromJson(Map<String, dynamic> json) => _$MyAppointmentQueueFromJson(json);

  Map<String, dynamic> toJson() => _$MyAppointmentQueueToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum MyAppointmentQueueStatusEnum {
@JsonValue(r'pending_approval')
pendingApproval(r'pending_approval'),
@JsonValue(r'scheduled')
scheduled(r'scheduled'),
@JsonValue(r'rejected')
rejected(r'rejected'),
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

const MyAppointmentQueueStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
