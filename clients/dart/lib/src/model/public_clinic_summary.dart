//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'public_clinic_summary.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PublicClinicSummary {
  /// Returns a new [PublicClinicSummary] instance.
  PublicClinicSummary({

    required  this.clinicId,

    required  this.slug,

    required  this.name,

    required  this.nameAr,

    required  this.specialty,

    required  this.specialtyAr,

    required  this.location,

    required  this.locationAr,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'slug',
    required: true,
    includeIfNull: false,
  )


  final String slug;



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





    @override
    bool operator ==(Object other) => identical(this, other) || other is PublicClinicSummary &&
      other.clinicId == clinicId &&
      other.slug == slug &&
      other.name == name &&
      other.nameAr == nameAr &&
      other.specialty == specialty &&
      other.specialtyAr == specialtyAr &&
      other.location == location &&
      other.locationAr == locationAr;

    @override
    int get hashCode =>
        clinicId.hashCode +
        slug.hashCode +
        name.hashCode +
        nameAr.hashCode +
        specialty.hashCode +
        specialtyAr.hashCode +
        location.hashCode +
        locationAr.hashCode;

  factory PublicClinicSummary.fromJson(Map<String, dynamic> json) => _$PublicClinicSummaryFromJson(json);

  Map<String, dynamic> toJson() => _$PublicClinicSummaryToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
