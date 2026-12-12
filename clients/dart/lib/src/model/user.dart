//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'user.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class User {
  /// Returns a new [User] instance.
  User({

    required  this.id,

    required  this.name,

    required  this.email,

    required  this.phone,

    required  this.language,
  });

          // minimum: 1
  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final int id;



  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'email',
    required: true,
    includeIfNull: false,
  )


  final String email;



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


  final UserLanguageEnum language;





    @override
    bool operator ==(Object other) => identical(this, other) || other is User &&
      other.id == id &&
      other.name == name &&
      other.email == email &&
      other.phone == phone &&
      other.language == language;

    @override
    int get hashCode =>
        id.hashCode +
        name.hashCode +
        email.hashCode +
        phone.hashCode +
        language.hashCode;

  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);

  Map<String, dynamic> toJson() => _$UserToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum UserLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const UserLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}
