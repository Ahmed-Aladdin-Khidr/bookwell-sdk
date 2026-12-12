//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/usage_event.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'usage_batch.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class UsageBatch {
  /// Returns a new [UsageBatch] instance.
  UsageBatch({

    required  this.events,
  });

  @JsonKey(

    name: r'events',
    required: true,
    includeIfNull: false,
  )


  final List<UsageEvent> events;





    @override
    bool operator ==(Object other) => identical(this, other) || other is UsageBatch &&
      other.events == events;

    @override
    int get hashCode =>
        events.hashCode;

  factory UsageBatch.fromJson(Map<String, dynamic> json) => _$UsageBatchFromJson(json);

  Map<String, dynamic> toJson() => _$UsageBatchToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
