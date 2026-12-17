//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'appointment_clinic.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AppointmentClinic {
  /// Returns a new [AppointmentClinic] instance.
  AppointmentClinic({

    required  this.clinicId,

    required  this.slug,

    required  this.name,

    required  this.nameAr,

    required  this.location,

    required  this.locationAr,

    required  this.publicPhone,

     this.additionalPublicPhones,

    required  this.publicEmail,

    required  this.timezone,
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



  @JsonKey(

    name: r'timezone',
    required: true,
    includeIfNull: false,
  )


  final String timezone;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AppointmentClinic &&
      other.clinicId == clinicId &&
      other.slug == slug &&
      other.name == name &&
      other.nameAr == nameAr &&
      other.location == location &&
      other.locationAr == locationAr &&
      other.publicPhone == publicPhone &&
      other.additionalPublicPhones == additionalPublicPhones &&
      other.publicEmail == publicEmail &&
      other.timezone == timezone;

    @override
    int get hashCode =>
        clinicId.hashCode +
        slug.hashCode +
        name.hashCode +
        nameAr.hashCode +
        location.hashCode +
        locationAr.hashCode +
        publicPhone.hashCode +
        additionalPublicPhones.hashCode +
        publicEmail.hashCode +
        timezone.hashCode;

  factory AppointmentClinic.fromJson(Map<String, dynamic> json) => _$AppointmentClinicFromJson(json);

  Map<String, dynamic> toJson() => _$AppointmentClinicToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
