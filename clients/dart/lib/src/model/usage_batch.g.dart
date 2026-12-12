// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'usage_batch.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$UsageBatchCWProxy {
  UsageBatch events(List<UsageEvent> events);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `UsageBatch(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// UsageBatch(...).copyWith(id: 12, name: "My name")
  /// ```
  UsageBatch call({List<UsageEvent> events});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfUsageBatch.copyWith(...)` or call `instanceOfUsageBatch.copyWith.fieldName(value)` for a single field.
class _$UsageBatchCWProxyImpl implements _$UsageBatchCWProxy {
  const _$UsageBatchCWProxyImpl(this._value);

  final UsageBatch _value;

  @override
  UsageBatch events(List<UsageEvent> events) => call(events: events);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `UsageBatch(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// UsageBatch(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  UsageBatch call({Object? events = const $CopyWithPlaceholder()}) {
    return UsageBatch(
      events: events == const $CopyWithPlaceholder() || events == null
          ? _value.events
          // ignore: cast_nullable_to_non_nullable
          : events as List<UsageEvent>,
    );
  }
}

extension $UsageBatchCopyWith on UsageBatch {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfUsageBatch.copyWith(...)` or `instanceOfUsageBatch.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$UsageBatchCWProxy get copyWith => _$UsageBatchCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

UsageBatch _$UsageBatchFromJson(Map<String, dynamic> json) =>
    $checkedCreate('UsageBatch', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['events']);
      final val = UsageBatch(
        events: $checkedConvert(
          'events',
          (v) => (v as List<dynamic>)
              .map((e) => UsageEvent.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
      );
      return val;
    });

Map<String, dynamic> _$UsageBatchToJson(UsageBatch instance) =>
    <String, dynamic>{
      'events': instance.events.map((e) => e.toJson()).toList(),
    };
