//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_audit_entry.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformAuditEntry {
  /// Returns a new [PlatformAuditEntry] instance.
  PlatformAuditEntry({

    required  this.id,

    required  this.clinicId,

    required  this.actorKey,

    required  this.status,

    required  this.reason,

    required  this.version,

    required  this.occurredAt,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final int id;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'actorKey',
    required: true,
    includeIfNull: false,
  )


  final String actorKey;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final PlatformAuditEntryStatusEnum status;



  @JsonKey(

    name: r'reason',
    required: true,
    includeIfNull: false,
  )


  final PlatformAuditEntryReasonEnum reason;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'version',
    required: true,
    includeIfNull: false,
  )


  final int version;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'occurredAt',
    required: true,
    includeIfNull: false,
  )


  final int occurredAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformAuditEntry &&
      other.id == id &&
      other.clinicId == clinicId &&
      other.actorKey == actorKey &&
      other.status == status &&
      other.reason == reason &&
      other.version == version &&
      other.occurredAt == occurredAt;

    @override
    int get hashCode =>
        id.hashCode +
        clinicId.hashCode +
        actorKey.hashCode +
        status.hashCode +
        reason.hashCode +
        version.hashCode +
        occurredAt.hashCode;

  factory PlatformAuditEntry.fromJson(Map<String, dynamic> json) => _$PlatformAuditEntryFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformAuditEntryToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PlatformAuditEntryStatusEnum {
@JsonValue(r'active')
active(r'active'),
@JsonValue(r'paused')
paused(r'paused');

const PlatformAuditEntryStatusEnum(this.value);

final String value;

@override
String toString() => value;
}


enum PlatformAuditEntryReasonEnum {
@JsonValue(r'quality_review')
qualityReview(r'quality_review'),
@JsonValue(r'owner_request')
ownerRequest(r'owner_request'),
@JsonValue(r'security_review')
securityReview(r'security_review'),
@JsonValue(r'resolved')
resolved(r'resolved');

const PlatformAuditEntryReasonEnum(this.value);

final String value;

@override
String toString() => value;
}
