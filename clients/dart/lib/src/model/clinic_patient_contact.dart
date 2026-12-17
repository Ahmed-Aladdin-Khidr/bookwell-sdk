//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_patient_contact.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicPatientContact {
  /// Returns a new [ClinicPatientContact] instance.
  ClinicPatientContact({

    required  this.name,

    required  this.phone,
  });

  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



      /// Private clinic contact, never AI context or analytics. No SMS ownership verification in early access.
  @JsonKey(

    name: r'phone',
    required: true,
    includeIfNull: false,
  )


  final String phone;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicPatientContact &&
      other.name == name &&
      other.phone == phone;

    @override
    int get hashCode =>
        name.hashCode +
        phone.hashCode;

  factory ClinicPatientContact.fromJson(Map<String, dynamic> json) => _$ClinicPatientContactFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicPatientContactToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
