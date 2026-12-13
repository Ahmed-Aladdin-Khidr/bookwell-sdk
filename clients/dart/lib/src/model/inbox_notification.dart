//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/notification_clinic.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'inbox_notification.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InboxNotification {
  /// Returns a new [InboxNotification] instance.
  InboxNotification({

    required  this.id,

    required  this.kind,

    required  this.occurredAt,

    required  this.readAt,

    required  this.clinic,

    required  this.appointmentId,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final int id;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final InboxNotificationKindEnum kind;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'occurredAt',
    required: true,
    includeIfNull: false,
  )


  final int occurredAt;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'readAt',
    required: true,
    includeIfNull: true,
  )


  final int? readAt;



  @JsonKey(

    name: r'clinic',
    required: true,
    includeIfNull: false,
  )


  final NotificationClinic clinic;



      /// Private local navigation hint only. Reauthorize the destination; never transmit it to analytics or notification lock screens.
  @JsonKey(

    name: r'appointmentId',
    required: true,
    includeIfNull: false,
  )


  final String appointmentId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InboxNotification &&
      other.id == id &&
      other.kind == kind &&
      other.occurredAt == occurredAt &&
      other.readAt == readAt &&
      other.clinic == clinic &&
      other.appointmentId == appointmentId;

    @override
    int get hashCode =>
        id.hashCode +
        kind.hashCode +
        occurredAt.hashCode +
        (readAt == null ? 0 : readAt.hashCode) +
        clinic.hashCode +
        appointmentId.hashCode;

  factory InboxNotification.fromJson(Map<String, dynamic> json) => _$InboxNotificationFromJson(json);

  Map<String, dynamic> toJson() => _$InboxNotificationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum InboxNotificationKindEnum {
@JsonValue(r'appointment_booked')
appointmentBooked(r'appointment_booked'),
@JsonValue(r'arrival_requested')
arrivalRequested(r'arrival_requested'),
@JsonValue(r'patient_checked_in')
patientCheckedIn(r'patient_checked_in'),
@JsonValue(r'consultation_started')
consultationStarted(r'consultation_started'),
@JsonValue(r'consultation_completed')
consultationCompleted(r'consultation_completed'),
@JsonValue(r'appointment_cancelled')
appointmentCancelled(r'appointment_cancelled'),
@JsonValue(r'video_requested')
videoRequested(r'video_requested'),
@JsonValue(r'video_admitted')
videoAdmitted(r'video_admitted');

const InboxNotificationKindEnum(this.value);

final String value;

@override
String toString() => value;
}
