//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_moderation_update.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformModerationUpdate {
  /// Returns a new [PlatformModerationUpdate] instance.
  PlatformModerationUpdate({

    required  this.status,

    required  this.reason,

    required  this.expectedVersion,

    required  this.requestId,
  });

  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final PlatformModerationUpdateStatusEnum status;



  @JsonKey(

    name: r'reason',
    required: true,
    includeIfNull: false,
  )


  final PlatformModerationUpdateReasonEnum reason;



          // minimum: 0
          // maximum: 9007199254740990
  @JsonKey(

    name: r'expectedVersion',
    required: true,
    includeIfNull: false,
  )


  final int expectedVersion;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformModerationUpdate &&
      other.status == status &&
      other.reason == reason &&
      other.expectedVersion == expectedVersion &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        status.hashCode +
        reason.hashCode +
        expectedVersion.hashCode +
        requestId.hashCode;

  factory PlatformModerationUpdate.fromJson(Map<String, dynamic> json) => _$PlatformModerationUpdateFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformModerationUpdateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PlatformModerationUpdateStatusEnum {
@JsonValue(r'active')
active(r'active'),
@JsonValue(r'paused')
paused(r'paused');

const PlatformModerationUpdateStatusEnum(this.value);

final String value;

@override
String toString() => value;
}


enum PlatformModerationUpdateReasonEnum {
@JsonValue(r'quality_review')
qualityReview(r'quality_review'),
@JsonValue(r'owner_request')
ownerRequest(r'owner_request'),
@JsonValue(r'security_review')
securityReview(r'security_review'),
@JsonValue(r'resolved')
resolved(r'resolved');

const PlatformModerationUpdateReasonEnum(this.value);

final String value;

@override
String toString() => value;
}
