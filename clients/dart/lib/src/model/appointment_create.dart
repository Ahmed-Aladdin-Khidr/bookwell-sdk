//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'appointment_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AppointmentCreate {
  /// Returns a new [AppointmentCreate] instance.
  AppointmentCreate({

    required  this.slotId,

    required  this.confirmClinicAccess,

    required  this.requestId,

    required  this.patientName,

    required  this.patientPhone,
  });

  @JsonKey(

    name: r'slotId',
    required: true,
    includeIfNull: false,
  )


  final String slotId;



  @JsonKey(

    name: r'confirmClinicAccess',
    required: true,
    includeIfNull: false,
  )


  final bool confirmClinicAccess;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



  @JsonKey(

    name: r'patientName',
    required: true,
    includeIfNull: false,
  )


  final String patientName;



      /// Private clinic contact, never AI context or analytics. No SMS ownership verification in early access.
  @JsonKey(

    name: r'patientPhone',
    required: true,
    includeIfNull: false,
  )


  final String patientPhone;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AppointmentCreate &&
      other.slotId == slotId &&
      other.confirmClinicAccess == confirmClinicAccess &&
      other.requestId == requestId &&
      other.patientName == patientName &&
      other.patientPhone == patientPhone;

    @override
    int get hashCode =>
        slotId.hashCode +
        confirmClinicAccess.hashCode +
        requestId.hashCode +
        patientName.hashCode +
        patientPhone.hashCode;

  factory AppointmentCreate.fromJson(Map<String, dynamic> json) => _$AppointmentCreateFromJson(json);

  Map<String, dynamic> toJson() => _$AppointmentCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
