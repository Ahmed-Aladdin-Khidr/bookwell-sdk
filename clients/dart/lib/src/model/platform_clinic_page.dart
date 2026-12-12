//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/platform_clinic.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_clinic_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformClinicPage {
  /// Returns a new [PlatformClinicPage] instance.
  PlatformClinicPage({

    required  this.clinics,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'clinics',
    required: true,
    includeIfNull: false,
  )


  final List<PlatformClinic> clinics;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final int? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformClinicPage &&
      other.clinics == clinics &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        clinics.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory PlatformClinicPage.fromJson(Map<String, dynamic> json) => _$PlatformClinicPageFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformClinicPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
