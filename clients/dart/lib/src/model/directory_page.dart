//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/public_clinic_summary.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'directory_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class DirectoryPage {
  /// Returns a new [DirectoryPage] instance.
  DirectoryPage({

    required  this.clinics,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'clinics',
    required: true,
    includeIfNull: false,
  )


  final List<PublicClinicSummary> clinics;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final int? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is DirectoryPage &&
      other.clinics == clinics &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        clinics.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory DirectoryPage.fromJson(Map<String, dynamic> json) => _$DirectoryPageFromJson(json);

  Map<String, dynamic> toJson() => _$DirectoryPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
