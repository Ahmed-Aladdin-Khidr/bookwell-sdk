//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/directory_profile.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'public_clinic.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PublicClinic {
  /// Returns a new [PublicClinic] instance.
  PublicClinic({

    required  this.clinicId,

    required  this.slug,

    required  this.timezone,

    required  this.profile,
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

    name: r'timezone',
    required: true,
    includeIfNull: false,
  )


  final String timezone;



  @JsonKey(

    name: r'profile',
    required: true,
    includeIfNull: false,
  )


  final DirectoryProfile profile;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PublicClinic &&
      other.clinicId == clinicId &&
      other.slug == slug &&
      other.timezone == timezone &&
      other.profile == profile;

    @override
    int get hashCode =>
        clinicId.hashCode +
        slug.hashCode +
        timezone.hashCode +
        profile.hashCode;

  factory PublicClinic.fromJson(Map<String, dynamic> json) => _$PublicClinicFromJson(json);

  Map<String, dynamic> toJson() => _$PublicClinicToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
