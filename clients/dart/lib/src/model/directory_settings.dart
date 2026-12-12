//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/directory_profile.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'directory_settings.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class DirectorySettings {
  /// Returns a new [DirectorySettings] instance.
  DirectorySettings({

    required  this.published,

     this.profile,
  });

  @JsonKey(

    name: r'published',
    required: true,
    includeIfNull: false,
  )


  final bool published;



  @JsonKey(

    name: r'profile',
    required: false,
    includeIfNull: false,
  )


  final DirectoryProfile? profile;





    @override
    bool operator ==(Object other) => identical(this, other) || other is DirectorySettings &&
      other.published == published &&
      other.profile == profile;

    @override
    int get hashCode =>
        published.hashCode +
        profile.hashCode;

  factory DirectorySettings.fromJson(Map<String, dynamic> json) => _$DirectorySettingsFromJson(json);

  Map<String, dynamic> toJson() => _$DirectorySettingsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
