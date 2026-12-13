//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'push_test_receipt.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PushTestReceipt {
  /// Returns a new [PushTestReceipt] instance.
  PushTestReceipt({

    required  this.queued,
  });

  @JsonKey(

    name: r'queued',
    required: true,
    includeIfNull: false,
  )


  final bool queued;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PushTestReceipt &&
      other.queued == queued;

    @override
    int get hashCode =>
        queued.hashCode;

  factory PushTestReceipt.fromJson(Map<String, dynamic> json) => _$PushTestReceiptFromJson(json);

  Map<String, dynamic> toJson() => _$PushTestReceiptToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
