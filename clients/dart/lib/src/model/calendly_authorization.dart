//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'calendly_authorization.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CalendlyAuthorization {
  /// Returns a new [CalendlyAuthorization] instance.
  CalendlyAuthorization({

    required  this.authorizationUrl,

    required  this.expiresAt,
  });

  @JsonKey(

    name: r'authorizationUrl',
    required: true,
    includeIfNull: false,
  )


  final String authorizationUrl;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'expiresAt',
    required: true,
    includeIfNull: false,
  )


  final int expiresAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CalendlyAuthorization &&
      other.authorizationUrl == authorizationUrl &&
      other.expiresAt == expiresAt;

    @override
    int get hashCode =>
        authorizationUrl.hashCode +
        expiresAt.hashCode;

  factory CalendlyAuthorization.fromJson(Map<String, dynamic> json) => _$CalendlyAuthorizationFromJson(json);

  Map<String, dynamic> toJson() => _$CalendlyAuthorizationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
