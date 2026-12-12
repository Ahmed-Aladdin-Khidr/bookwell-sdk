//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/inbox_notification.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'notification_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class NotificationPage {
  /// Returns a new [NotificationPage] instance.
  NotificationPage({

    required  this.notifications,

    required  this.unreadCount,

    required  this.nextAfter,

    required  this.generatedAt,

    required  this.refreshAfterSeconds,
  });

  @JsonKey(

    name: r'notifications',
    required: true,
    includeIfNull: false,
  )


  final List<InboxNotification> notifications;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'unreadCount',
    required: true,
    includeIfNull: false,
  )


  final int unreadCount;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'generatedAt',
    required: true,
    includeIfNull: false,
  )


  final int generatedAt;



  @JsonKey(

    name: r'refreshAfterSeconds',
    required: true,
    includeIfNull: false,
  )


  final NotificationPageRefreshAfterSecondsEnum refreshAfterSeconds;





    @override
    bool operator ==(Object other) => identical(this, other) || other is NotificationPage &&
      other.notifications == notifications &&
      other.unreadCount == unreadCount &&
      other.nextAfter == nextAfter &&
      other.generatedAt == generatedAt &&
      other.refreshAfterSeconds == refreshAfterSeconds;

    @override
    int get hashCode =>
        notifications.hashCode +
        unreadCount.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode) +
        generatedAt.hashCode +
        refreshAfterSeconds.hashCode;

  factory NotificationPage.fromJson(Map<String, dynamic> json) => _$NotificationPageFromJson(json);

  Map<String, dynamic> toJson() => _$NotificationPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum NotificationPageRefreshAfterSecondsEnum {
@JsonValue(30)
number30('30');

const NotificationPageRefreshAfterSecondsEnum(this.value);

final String value;

@override
String toString() => value;
}
