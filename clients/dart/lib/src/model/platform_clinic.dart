//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_clinic.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformClinic {
  /// Returns a new [PlatformClinic] instance.
  PlatformClinic({

    required  this.clinicId,

    required  this.name,

    required  this.slug,

    required  this.timezone,

    required  this.published,

    required  this.moderationStatus,

    required  this.moderationVersion,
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



      /// Whether the owner requested publication; a platform pause still hides it.
  @JsonKey(

    name: r'published',
    required: true,
    includeIfNull: false,
  )


  final bool published;



  @JsonKey(

    name: r'moderationStatus',
    required: true,
    includeIfNull: false,
  )


  final PlatformClinicModerationStatusEnum moderationStatus;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'moderationVersion',
    required: true,
    includeIfNull: false,
  )


  final int moderationVersion;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformClinic &&
      other.clinicId == clinicId &&
      other.name == name &&
      other.slug == slug &&
      other.timezone == timezone &&
      other.published == published &&
      other.moderationStatus == moderationStatus &&
      other.moderationVersion == moderationVersion;

    @override
    int get hashCode =>
        clinicId.hashCode +
        name.hashCode +
        slug.hashCode +
        timezone.hashCode +
        published.hashCode +
        moderationStatus.hashCode +
        moderationVersion.hashCode;

  factory PlatformClinic.fromJson(Map<String, dynamic> json) => _$PlatformClinicFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformClinicToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PlatformClinicModerationStatusEnum {
@JsonValue(r'active')
active(r'active'),
@JsonValue(r'paused')
paused(r'paused');

const PlatformClinicModerationStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
