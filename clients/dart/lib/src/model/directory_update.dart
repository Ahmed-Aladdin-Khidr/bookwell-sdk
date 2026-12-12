//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/directory_profile.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'directory_update.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class DirectoryUpdate {
  /// Returns a new [DirectoryUpdate] instance.
  DirectoryUpdate({

    required  this.published,

     this.profile,

     this.confirmPublic,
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



  @JsonKey(

    name: r'confirmPublic',
    required: false,
    includeIfNull: false,
  )


  final bool? confirmPublic;





    @override
    bool operator ==(Object other) => identical(this, other) || other is DirectoryUpdate &&
      other.published == published &&
      other.profile == profile &&
      other.confirmPublic == confirmPublic;

    @override
    int get hashCode =>
        published.hashCode +
        profile.hashCode +
        confirmPublic.hashCode;

  factory DirectoryUpdate.fromJson(Map<String, dynamic> json) => _$DirectoryUpdateFromJson(json);

  Map<String, dynamic> toJson() => _$DirectoryUpdateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
