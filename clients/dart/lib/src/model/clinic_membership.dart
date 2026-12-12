//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_membership.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicMembership {
  /// Returns a new [ClinicMembership] instance.
  ClinicMembership({

    required  this.clinicId,

    required  this.name,

    required  this.slug,

    required  this.timezone,

    required  this.role,

    required  this.isOwner,
  });

          // minimum: 1
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'slug',
    required: true,
    includeIfNull: false,
  )


  final String slug;



  @JsonKey(

    name: r'timezone',
    required: true,
    includeIfNull: false,
  )


  final String timezone;



      /// Generic practitioner role for all clinic specialties. Dentist is retained only for migration compatibility with existing WordPress memberships.
  @JsonKey(

    name: r'role',
    required: true,
    includeIfNull: false,
  )


  final ClinicMembershipRoleEnum role;



  @JsonKey(

    name: r'isOwner',
    required: true,
    includeIfNull: false,
  )


  final bool isOwner;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicMembership &&
      other.clinicId == clinicId &&
      other.name == name &&
      other.slug == slug &&
      other.timezone == timezone &&
      other.role == role &&
      other.isOwner == isOwner;

    @override
    int get hashCode =>
        clinicId.hashCode +
        name.hashCode +
        slug.hashCode +
        timezone.hashCode +
        role.hashCode +
        isOwner.hashCode;

  factory ClinicMembership.fromJson(Map<String, dynamic> json) => _$ClinicMembershipFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicMembershipToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

/// Generic practitioner role for all clinic specialties. Dentist is retained only for migration compatibility with existing WordPress memberships.
enum ClinicMembershipRoleEnum {
@JsonValue(r'practitioner')
practitioner(r'practitioner'),
@JsonValue(r'dentist')
dentist(r'dentist'),
@JsonValue(r'receptionist')
receptionist(r'receptionist'),
@JsonValue(r'patient')
patient(r'patient');

const ClinicMembershipRoleEnum(this.value);

final String value;

@override
String toString() => value;
}
