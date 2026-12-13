//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'push_installation.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PushInstallation {
  /// Returns a new [PushInstallation] instance.
  PushInstallation({

    required  this.installationId,

    required  this.version,

    required  this.enabled,

    required  this.transport,

    required  this.language,

    required  this.updatedAt,
  });

  @JsonKey(

    name: r'installationId',
    required: true,
    includeIfNull: false,
  )


  final String installationId;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'version',
    required: true,
    includeIfNull: false,
  )


  final int version;



  @JsonKey(

    name: r'enabled',
    required: true,
    includeIfNull: false,
  )


  final bool enabled;



  @JsonKey(

    name: r'transport',
    required: true,
    includeIfNull: true,
  )


  final PushInstallationTransportEnum? transport;



  @JsonKey(

    name: r'language',
    required: true,
    includeIfNull: false,
  )


  final PushInstallationLanguageEnum language;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'updatedAt',
    required: true,
    includeIfNull: true,
  )


  final int? updatedAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PushInstallation &&
      other.installationId == installationId &&
      other.version == version &&
      other.enabled == enabled &&
      other.transport == transport &&
      other.language == language &&
      other.updatedAt == updatedAt;

    @override
    int get hashCode =>
        installationId.hashCode +
        version.hashCode +
        enabled.hashCode +
        (transport == null ? 0 : transport.hashCode) +
        language.hashCode +
        (updatedAt == null ? 0 : updatedAt.hashCode);

  factory PushInstallation.fromJson(Map<String, dynamic> json) => _$PushInstallationFromJson(json);

  Map<String, dynamic> toJson() => _$PushInstallationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PushInstallationTransportEnum {
@JsonValue(r'webpush')
webpush(r'webpush'),
@JsonValue(r'fcm')
fcm(r'fcm');

const PushInstallationTransportEnum(this.value);

final String value;

@override
String toString() => value;
}


enum PushInstallationLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const PushInstallationLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}
