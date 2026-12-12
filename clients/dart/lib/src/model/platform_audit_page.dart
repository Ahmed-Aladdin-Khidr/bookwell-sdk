//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/platform_audit_entry.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_audit_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformAuditPage {
  /// Returns a new [PlatformAuditPage] instance.
  PlatformAuditPage({

    required  this.entries,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'entries',
    required: true,
    includeIfNull: false,
  )


  final List<PlatformAuditEntry> entries;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final int? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformAuditPage &&
      other.entries == entries &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        entries.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory PlatformAuditPage.fromJson(Map<String, dynamic> json) => _$PlatformAuditPageFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformAuditPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
