//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'web_push_registration.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class WebPushRegistration {
  /// Returns a new [WebPushRegistration] instance.
  WebPushRegistration({

    required  this.installationId,

    required  this.requestId,

    required  this.expectedVersion,

    required  this.confirmPermission,

    required  this.language,

    required  this.endpoint,

    required  this.p256dh,

    required  this.auth,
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


  final WebPushRegistrationLanguageEnum language;



      /// Private delivery endpoint; HTTPS provider allowlist is enforced server-side. Never put in URLs, logs or analytics.
  @JsonKey(

    name: r'endpoint',
    required: true,
    includeIfNull: false,
  )


  final String endpoint;



  @JsonKey(

    name: r'p256dh',
    required: true,
    includeIfNull: false,
  )


  final String p256dh;



  @JsonKey(

    name: r'auth',
    required: true,
    includeIfNull: false,
  )


  final String auth;





    @override
    bool operator ==(Object other) => identical(this, other) || other is WebPushRegistration &&
      other.installationId == installationId &&
      other.requestId == requestId &&
      other.expectedVersion == expectedVersion &&
      other.confirmPermission == confirmPermission &&
      other.language == language &&
      other.endpoint == endpoint &&
      other.p256dh == p256dh &&
      other.auth == auth;

    @override
    int get hashCode =>
        installationId.hashCode +
        requestId.hashCode +
        expectedVersion.hashCode +
        confirmPermission.hashCode +
        language.hashCode +
        endpoint.hashCode +
        p256dh.hashCode +
        auth.hashCode;

  factory WebPushRegistration.fromJson(Map<String, dynamic> json) => _$WebPushRegistrationFromJson(json);

  Map<String, dynamic> toJson() => _$WebPushRegistrationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum WebPushRegistrationLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const WebPushRegistrationLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}
