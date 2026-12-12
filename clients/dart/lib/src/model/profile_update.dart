//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'profile_update.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ProfileUpdate {
  /// Returns a new [ProfileUpdate] instance.
  ProfileUpdate({

    required  this.name,

    required  this.phone,

    required  this.language,
  });

  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'phone',
    required: true,
    includeIfNull: false,
  )


  final String phone;



  @JsonKey(

    name: r'language',
    required: true,
    includeIfNull: false,
  )


  final ProfileUpdateLanguageEnum language;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ProfileUpdate &&
      other.name == name &&
      other.phone == phone &&
      other.language == language;

    @override
    int get hashCode =>
        name.hashCode +
        phone.hashCode +
        language.hashCode;

  factory ProfileUpdate.fromJson(Map<String, dynamic> json) => _$ProfileUpdateFromJson(json);

  Map<String, dynamic> toJson() => _$ProfileUpdateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ProfileUpdateLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const ProfileUpdateLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}
