//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'calendly_connection.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CalendlyConnection {
  /// Returns a new [CalendlyConnection] instance.
  CalendlyConnection({

    required  this.status,

    required  this.version,

    required  this.providerName,

    required  this.providerEmail,

    required  this.connectedAt,

    required  this.authorizationExpiresAt,

    required  this.revocationPending,
  });

  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final CalendlyConnectionStatusEnum status;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'version',
    required: true,
    includeIfNull: false,
  )


  final int version;



  @JsonKey(

    name: r'providerName',
    required: true,
    includeIfNull: true,
  )


  final String? providerName;



  @JsonKey(

    name: r'providerEmail',
    required: true,
    includeIfNull: true,
  )


  final String? providerEmail;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'connectedAt',
    required: true,
    includeIfNull: true,
  )


  final int? connectedAt;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'authorizationExpiresAt',
    required: true,
    includeIfNull: true,
  )


  final int? authorizationExpiresAt;



  @JsonKey(

    name: r'revocationPending',
    required: true,
    includeIfNull: false,
  )


  final bool revocationPending;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CalendlyConnection &&
      other.status == status &&
      other.version == version &&
      other.providerName == providerName &&
      other.providerEmail == providerEmail &&
      other.connectedAt == connectedAt &&
      other.authorizationExpiresAt == authorizationExpiresAt &&
      other.revocationPending == revocationPending;

    @override
    int get hashCode =>
        status.hashCode +
        version.hashCode +
        (providerName == null ? 0 : providerName.hashCode) +
        (providerEmail == null ? 0 : providerEmail.hashCode) +
        (connectedAt == null ? 0 : connectedAt.hashCode) +
        (authorizationExpiresAt == null ? 0 : authorizationExpiresAt.hashCode) +
        revocationPending.hashCode;

  factory CalendlyConnection.fromJson(Map<String, dynamic> json) => _$CalendlyConnectionFromJson(json);

  Map<String, dynamic> toJson() => _$CalendlyConnectionToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum CalendlyConnectionStatusEnum {
@JsonValue(r'not_connected')
notConnected(r'not_connected'),
@JsonValue(r'authorizing')
authorizing(r'authorizing'),
@JsonValue(r'pending_confirmation')
pendingConfirmation(r'pending_confirmation'),
@JsonValue(r'connected')
connected(r'connected'),
@JsonValue(r'reconnect_required')
reconnectRequired(r'reconnect_required');

const CalendlyConnectionStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
