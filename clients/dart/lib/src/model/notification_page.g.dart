// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'notification_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$NotificationPageCWProxy {
  NotificationPage notifications(List<InboxNotification> notifications);

  NotificationPage unreadCount(int unreadCount);

  NotificationPage nextAfter(String? nextAfter);

  NotificationPage generatedAt(int generatedAt);

  NotificationPage refreshAfterSeconds(
    NotificationPageRefreshAfterSecondsEnum refreshAfterSeconds,
  );

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationPage(...).copyWith(id: 12, name: "My name")
  /// ```
  NotificationPage call({
    List<InboxNotification> notifications,
    int unreadCount,
    String? nextAfter,
    int generatedAt,
    NotificationPageRefreshAfterSecondsEnum refreshAfterSeconds,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfNotificationPage.copyWith(...)` or call `instanceOfNotificationPage.copyWith.fieldName(value)` for a single field.
class _$NotificationPageCWProxyImpl implements _$NotificationPageCWProxy {
  const _$NotificationPageCWProxyImpl(this._value);

  final NotificationPage _value;

  @override
  NotificationPage notifications(List<InboxNotification> notifications) =>
      call(notifications: notifications);

  @override
  NotificationPage unreadCount(int unreadCount) =>
      call(unreadCount: unreadCount);

  @override
  NotificationPage nextAfter(String? nextAfter) => call(nextAfter: nextAfter);

  @override
  NotificationPage generatedAt(int generatedAt) =>
      call(generatedAt: generatedAt);

  @override
  NotificationPage refreshAfterSeconds(
    NotificationPageRefreshAfterSecondsEnum refreshAfterSeconds,
  ) => call(refreshAfterSeconds: refreshAfterSeconds);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  NotificationPage call({
    Object? notifications = const $CopyWithPlaceholder(),
    Object? unreadCount = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
    Object? generatedAt = const $CopyWithPlaceholder(),
    Object? refreshAfterSeconds = const $CopyWithPlaceholder(),
  }) {
    return NotificationPage(
      notifications:
          notifications == const $CopyWithPlaceholder() || notifications == null
          ? _value.notifications
          // ignore: cast_nullable_to_non_nullable
          : notifications as List<InboxNotification>,
      unreadCount:
          unreadCount == const $CopyWithPlaceholder() || unreadCount == null
          ? _value.unreadCount
          // ignore: cast_nullable_to_non_nullable
          : unreadCount as int,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
      generatedAt:
          generatedAt == const $CopyWithPlaceholder() || generatedAt == null
          ? _value.generatedAt
          // ignore: cast_nullable_to_non_nullable
          : generatedAt as int,
      refreshAfterSeconds:
          refreshAfterSeconds == const $CopyWithPlaceholder() ||
              refreshAfterSeconds == null
          ? _value.refreshAfterSeconds
          // ignore: cast_nullable_to_non_nullable
          : refreshAfterSeconds as NotificationPageRefreshAfterSecondsEnum,
    );
  }
}

extension $NotificationPageCopyWith on NotificationPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfNotificationPage.copyWith(...)` or `instanceOfNotificationPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$NotificationPageCWProxy get copyWith => _$NotificationPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

NotificationPage _$NotificationPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('NotificationPage', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'notifications',
          'unreadCount',
          'nextAfter',
          'generatedAt',
          'refreshAfterSeconds',
        ],
      );
      final val = NotificationPage(
        notifications: $checkedConvert(
          'notifications',
          (v) => (v as List<dynamic>)
              .map((e) => InboxNotification.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        unreadCount: $checkedConvert('unreadCount', (v) => (v as num).toInt()),
        nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
        generatedAt: $checkedConvert('generatedAt', (v) => (v as num).toInt()),
        refreshAfterSeconds: $checkedConvert(
          'refreshAfterSeconds',
          (v) =>
              $enumDecode(_$NotificationPageRefreshAfterSecondsEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$NotificationPageToJson(NotificationPage instance) =>
    <String, dynamic>{
      'notifications': instance.notifications.map((e) => e.toJson()).toList(),
      'unreadCount': instance.unreadCount,
      'nextAfter': instance.nextAfter,
      'generatedAt': instance.generatedAt,
      'refreshAfterSeconds':
          _$NotificationPageRefreshAfterSecondsEnumEnumMap[instance
              .refreshAfterSeconds]!,
    };

const _$NotificationPageRefreshAfterSecondsEnumEnumMap = {
  NotificationPageRefreshAfterSecondsEnum.number30: 30,
};
