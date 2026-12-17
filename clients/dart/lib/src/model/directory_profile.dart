//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'directory_profile.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class DirectoryProfile {
  /// Returns a new [DirectoryProfile] instance.
  DirectoryProfile({

    required  this.name,

    required  this.nameAr,

    required  this.specialty,

    required  this.specialtyAr,

    required  this.location,

    required  this.locationAr,

    required  this.description,

    required  this.descriptionAr,

    required  this.publicPhone,

     this.additionalPublicPhones,

    required  this.publicEmail,
  });

  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'nameAr',
    required: true,
    includeIfNull: false,
  )


  final String nameAr;



  @JsonKey(

    name: r'specialty',
    required: true,
    includeIfNull: false,
  )


  final String specialty;



  @JsonKey(

    name: r'specialtyAr',
    required: true,
    includeIfNull: false,
  )


  final String specialtyAr;



  @JsonKey(

    name: r'location',
    required: true,
    includeIfNull: false,
  )


  final String location;



  @JsonKey(

    name: r'locationAr',
    required: true,
    includeIfNull: false,
  )


  final String locationAr;



  @JsonKey(

    name: r'description',
    required: true,
    includeIfNull: false,
  )


  final String description;



  @JsonKey(

    name: r'descriptionAr',
    required: true,
    includeIfNull: false,
  )


  final String descriptionAr;



  @JsonKey(

    name: r'publicPhone',
    required: true,
    includeIfNull: false,
  )


  final String publicPhone;



      /// Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.
  @JsonKey(

    name: r'additionalPublicPhones',
    required: false,
    includeIfNull: false,
  )


  final Set<String>? additionalPublicPhones;



  @JsonKey(

    name: r'publicEmail',
    required: true,
    includeIfNull: false,
  )


  final String publicEmail;





    @override
    bool operator ==(Object other) => identical(this, other) || other is DirectoryProfile &&
      other.name == name &&
      other.nameAr == nameAr &&
      other.specialty == specialty &&
      other.specialtyAr == specialtyAr &&
      other.location == location &&
      other.locationAr == locationAr &&
      other.description == description &&
      other.descriptionAr == descriptionAr &&
      other.publicPhone == publicPhone &&
      other.additionalPublicPhones == additionalPublicPhones &&
      other.publicEmail == publicEmail;

    @override
    int get hashCode =>
        name.hashCode +
        nameAr.hashCode +
        specialty.hashCode +
        specialtyAr.hashCode +
        location.hashCode +
        locationAr.hashCode +
        description.hashCode +
        descriptionAr.hashCode +
        publicPhone.hashCode +
        additionalPublicPhones.hashCode +
        publicEmail.hashCode;

  factory DirectoryProfile.fromJson(Map<String, dynamic> json) => _$DirectoryProfileFromJson(json);

  Map<String, dynamic> toJson() => _$DirectoryProfileToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
