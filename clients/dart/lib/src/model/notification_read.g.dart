// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'notification_read.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$NotificationReadCWProxy {
  NotificationRead confirmRead(bool confirmRead);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationRead(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationRead(...).copyWith(id: 12, name: "My name")
  /// ```
  NotificationRead call({bool confirmRead});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfNotificationRead.copyWith(...)` or call `instanceOfNotificationRead.copyWith.fieldName(value)` for a single field.
class _$NotificationReadCWProxyImpl implements _$NotificationReadCWProxy {
  const _$NotificationReadCWProxyImpl(this._value);

  final NotificationRead _value;

  @override
  NotificationRead confirmRead(bool confirmRead) =>
      call(confirmRead: confirmRead);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationRead(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationRead(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  NotificationRead call({Object? confirmRead = const $CopyWithPlaceholder()}) {
    return NotificationRead(
      confirmRead:
          confirmRead == const $CopyWithPlaceholder() || confirmRead == null
          ? _value.confirmRead
          // ignore: cast_nullable_to_non_nullable
          : confirmRead as bool,
    );
  }
}

extension $NotificationReadCopyWith on NotificationRead {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfNotificationRead.copyWith(...)` or `instanceOfNotificationRead.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$NotificationReadCWProxy get copyWith => _$NotificationReadCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

NotificationRead _$NotificationReadFromJson(Map<String, dynamic> json) =>
    $checkedCreate('NotificationRead', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmRead']);
      final val = NotificationRead(
        confirmRead: $checkedConvert('confirmRead', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$NotificationReadToJson(NotificationRead instance) =>
    <String, dynamic>{'confirmRead': instance.confirmRead};
