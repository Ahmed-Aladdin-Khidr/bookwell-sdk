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

    required  this.confirmClinicApproval,

    required  this.patientPhone,

     this.patientName,

    required  this.requestId,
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



      /// Client shows that submission is a request requiring clinic approval, not a confirmed booking. Older clients must upgrade before creating requests.
  @JsonKey(

    name: r'confirmClinicApproval',
    required: true,
    includeIfNull: false,
  )


  final bool confirmClinicApproval;



      /// Required appointment contact number in international format. Private clinic contact data, never AI context or analytics. Ownership is not SMS-verified.
  @JsonKey(

    name: r'patientPhone',
    required: true,
    includeIfNull: false,
  )


  final String patientPhone;



      /// Optional patient-provided contact name for this request; missing or empty is allowed. Never AI context or analytics.
  @JsonKey(

    name: r'patientName',
    required: false,
    includeIfNull: false,
  )


  final String? patientName;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AppointmentCreate &&
      other.slotId == slotId &&
      other.confirmClinicAccess == confirmClinicAccess &&
      other.confirmClinicApproval == confirmClinicApproval &&
      other.patientPhone == patientPhone &&
      other.patientName == patientName &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        slotId.hashCode +
        confirmClinicAccess.hashCode +
        confirmClinicApproval.hashCode +
        patientPhone.hashCode +
        patientName.hashCode +
        requestId.hashCode;

  factory AppointmentCreate.fromJson(Map<String, dynamic> json) => _$AppointmentCreateFromJson(json);

  Map<String, dynamic> toJson() => _$AppointmentCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
