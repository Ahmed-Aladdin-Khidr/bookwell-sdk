//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/clinic_queue.dart';
import 'package:bookwell_sdk/src/model/office_appointment.dart';
import 'package:bookwell_sdk/src/model/staff_appointment.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_clinic_queue.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffClinicQueue {
  /// Returns a new [StaffClinicQueue] instance.
  StaffClinicQueue({

    required  this.queue,

    required  this.arrivalRequests,

    required  this.appointments,

    required  this.nextAfter,

     this.officeAppointments,

     this.queuePolicy,

     this.queueRevision,
  });

  @JsonKey(

    name: r'queue',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueue queue;



      /// Clinic-wide unconfirmed current-day physical arrival requests. These are not public waiting counts.
          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'arrivalRequests',
    required: true,
    includeIfNull: false,
  )


  final int arrivalRequests;



  @JsonKey(

    name: r'appointments',
    required: true,
    includeIfNull: false,
  )


  final List<StaffAppointment> appointments;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;



  @JsonKey(

    name: r'officeAppointments',
    required: false,
    includeIfNull: false,
  )


  final List<OfficeAppointment>? officeAppointments;



  @JsonKey(

    name: r'queuePolicy',
    required: false,
    includeIfNull: false,
  )


  final StaffClinicQueueQueuePolicyEnum? queuePolicy;



          // minimum: 0
          // maximum: 9007199254740990
  @JsonKey(

    name: r'queueRevision',
    required: false,
    includeIfNull: false,
  )


  final int? queueRevision;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffClinicQueue &&
      other.queue == queue &&
      other.arrivalRequests == arrivalRequests &&
      other.appointments == appointments &&
      other.nextAfter == nextAfter &&
      other.officeAppointments == officeAppointments &&
      other.queuePolicy == queuePolicy &&
      other.queueRevision == queueRevision;

    @override
    int get hashCode =>
        queue.hashCode +
        arrivalRequests.hashCode +
        appointments.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode) +
        officeAppointments.hashCode +
        queuePolicy.hashCode +
        queueRevision.hashCode;

  factory StaffClinicQueue.fromJson(Map<String, dynamic> json) => _$StaffClinicQueueFromJson(json);

  Map<String, dynamic> toJson() => _$StaffClinicQueueToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum StaffClinicQueueQueuePolicyEnum {
@JsonValue(r'arrival')
arrival(r'arrival'),
@JsonValue(r'managed')
managed(r'managed');

const StaffClinicQueueQueuePolicyEnum(this.value);

final String value;

@override
String toString() => value;
}
