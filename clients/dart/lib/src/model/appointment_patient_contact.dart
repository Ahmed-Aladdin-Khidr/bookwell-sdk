//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'appointment_patient_contact.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AppointmentPatientContact {
  /// Returns a new [AppointmentPatientContact] instance.
  AppointmentPatientContact({

    required  this.name,

    required  this.email,

    required  this.phone,
  });

  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'email',
    required: true,
    includeIfNull: false,
  )


  final String email;



  @JsonKey(

    name: r'phone',
    required: true,
    includeIfNull: false,
  )


  final String phone;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AppointmentPatientContact &&
      other.name == name &&
      other.email == email &&
      other.phone == phone;

    @override
    int get hashCode =>
        name.hashCode +
        email.hashCode +
        phone.hashCode;

  factory AppointmentPatientContact.fromJson(Map<String, dynamic> json) => _$AppointmentPatientContactFromJson(json);

  Map<String, dynamic> toJson() => _$AppointmentPatientContactToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
