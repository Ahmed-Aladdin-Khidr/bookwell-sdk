//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/clinic_slot_replacement.dart';
import 'package:bookwell_sdk/src/model/clinic_patient_contact.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'office_appointment_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class OfficeAppointmentCreate {
  /// Returns a new [OfficeAppointmentCreate] instance.
  OfficeAppointmentCreate({

    required  this.slotId,

    required  this.contact,

    required  this.confirmBooking,

    required  this.confirmPresent,

    required  this.requestId,

     this.replacement,
  });

  @JsonKey(

    name: r'slotId',
    required: true,
    includeIfNull: false,
  )


  final String slotId;



  @JsonKey(

    name: r'contact',
    required: true,
    includeIfNull: false,
  )


  final ClinicPatientContact contact;



  @JsonKey(

    name: r'confirmBooking',
    required: true,
    includeIfNull: false,
  )


  final bool confirmBooking;



  @JsonKey(

    name: r'confirmPresent',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPresent;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



  @JsonKey(

    name: r'replacement',
    required: false,
    includeIfNull: false,
  )


  final ClinicSlotReplacement? replacement;





    @override
    bool operator ==(Object other) => identical(this, other) || other is OfficeAppointmentCreate &&
      other.slotId == slotId &&
      other.contact == contact &&
      other.confirmBooking == confirmBooking &&
      other.confirmPresent == confirmPresent &&
      other.requestId == requestId &&
      other.replacement == replacement;

    @override
    int get hashCode =>
        slotId.hashCode +
        contact.hashCode +
        confirmBooking.hashCode +
        confirmPresent.hashCode +
        requestId.hashCode +
        replacement.hashCode;

  factory OfficeAppointmentCreate.fromJson(Map<String, dynamic> json) => _$OfficeAppointmentCreateFromJson(json);

  Map<String, dynamic> toJson() => _$OfficeAppointmentCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
