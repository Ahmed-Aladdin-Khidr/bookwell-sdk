// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'events_accepted.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$EventsAcceptedCWProxy {
  EventsAccepted accepted(bool accepted);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `EventsAccepted(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// EventsAccepted(...).copyWith(id: 12, name: "My name")
  /// ```
  EventsAccepted call({bool accepted});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfEventsAccepted.copyWith(...)` or call `instanceOfEventsAccepted.copyWith.fieldName(value)` for a single field.
class _$EventsAcceptedCWProxyImpl implements _$EventsAcceptedCWProxy {
  const _$EventsAcceptedCWProxyImpl(this._value);

  final EventsAccepted _value;

  @override
  EventsAccepted accepted(bool accepted) => call(accepted: accepted);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `EventsAccepted(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// EventsAccepted(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  EventsAccepted call({Object? accepted = const $CopyWithPlaceholder()}) {
    return EventsAccepted(
      accepted: accepted == const $CopyWithPlaceholder() || accepted == null
          ? _value.accepted
          // ignore: cast_nullable_to_non_nullable
          : accepted as bool,
    );
  }
}

extension $EventsAcceptedCopyWith on EventsAccepted {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfEventsAccepted.copyWith(...)` or `instanceOfEventsAccepted.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$EventsAcceptedCWProxy get copyWith => _$EventsAcceptedCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

EventsAccepted _$EventsAcceptedFromJson(Map<String, dynamic> json) =>
    $checkedCreate('EventsAccepted', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['accepted']);
      final val = EventsAccepted(
        accepted: $checkedConvert('accepted', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$EventsAcceptedToJson(EventsAccepted instance) =>
    <String, dynamic>{'accepted': instance.accepted};
