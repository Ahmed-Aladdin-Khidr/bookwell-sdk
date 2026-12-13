//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'android_push_registration.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AndroidPushRegistration {
  /// Returns a new [AndroidPushRegistration] instance.
  AndroidPushRegistration({

    required  this.installationId,

    required  this.requestId,

    required  this.expectedVersion,

    required  this.confirmPermission,

    required  this.language,

    required  this.token,
  });

  @JsonKey(

    name: r'installationId',
    required: true,
    includeIfNull: false,
  )


  final String installationId;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'expectedVersion',
    required: true,
    includeIfNull: false,
  )


  final int expectedVersion;



  @JsonKey(

    name: r'confirmPermission',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPermission;



  @JsonKey(

    name: r'language',
    required: true,
    includeIfNull: false,
  )


  final AndroidPushRegistrationLanguageEnum language;



      /// Private FCM delivery token. Never log or return in projections.
  @JsonKey(

    name: r'token',
    required: true,
    includeIfNull: false,
  )


  final String token;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AndroidPushRegistration &&
      other.installationId == installationId &&
      other.requestId == requestId &&
      other.expectedVersion == expectedVersion &&
      other.confirmPermission == confirmPermission &&
      other.language == language &&
      other.token == token;

    @override
    int get hashCode =>
        installationId.hashCode +
        requestId.hashCode +
        expectedVersion.hashCode +
        confirmPermission.hashCode +
        language.hashCode +
        token.hashCode;

  factory AndroidPushRegistration.fromJson(Map<String, dynamic> json) => _$AndroidPushRegistrationFromJson(json);

  Map<String, dynamic> toJson() => _$AndroidPushRegistrationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AndroidPushRegistrationLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const AndroidPushRegistrationLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}
