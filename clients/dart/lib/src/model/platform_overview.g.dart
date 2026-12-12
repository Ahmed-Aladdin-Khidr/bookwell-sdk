// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_overview.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformOverviewCWProxy {
  PlatformOverview registeredAccounts(int registeredAccounts);

  PlatformOverview clinics(int clinics);

  PlatformOverview publishedClinics(int publishedClinics);

  PlatformOverview pausedClinics(int pausedClinics);

  PlatformOverview scheduledAppointments(int scheduledAppointments);

  PlatformOverview checkedInAppointments(int checkedInAppointments);

  PlatformOverview usageEventsLast24Hours(int usageEventsLast24Hours);

  PlatformOverview generatedAt(int generatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformOverview(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformOverview(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformOverview call({
    int registeredAccounts,
    int clinics,
    int publishedClinics,
    int pausedClinics,
    int scheduledAppointments,
    int checkedInAppointments,
    int usageEventsLast24Hours,
    int generatedAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformOverview.copyWith(...)` or call `instanceOfPlatformOverview.copyWith.fieldName(value)` for a single field.
class _$PlatformOverviewCWProxyImpl implements _$PlatformOverviewCWProxy {
  const _$PlatformOverviewCWProxyImpl(this._value);

  final PlatformOverview _value;

  @override
  PlatformOverview registeredAccounts(int registeredAccounts) =>
      call(registeredAccounts: registeredAccounts);

  @override
  PlatformOverview clinics(int clinics) => call(clinics: clinics);

  @override
  PlatformOverview publishedClinics(int publishedClinics) =>
      call(publishedClinics: publishedClinics);

  @override
  PlatformOverview pausedClinics(int pausedClinics) =>
      call(pausedClinics: pausedClinics);

  @override
  PlatformOverview scheduledAppointments(int scheduledAppointments) =>
      call(scheduledAppointments: scheduledAppointments);

  @override
  PlatformOverview checkedInAppointments(int checkedInAppointments) =>
      call(checkedInAppointments: checkedInAppointments);

  @override
  PlatformOverview usageEventsLast24Hours(int usageEventsLast24Hours) =>
      call(usageEventsLast24Hours: usageEventsLast24Hours);

  @override
  PlatformOverview generatedAt(int generatedAt) =>
      call(generatedAt: generatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformOverview(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformOverview(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformOverview call({
    Object? registeredAccounts = const $CopyWithPlaceholder(),
    Object? clinics = const $CopyWithPlaceholder(),
    Object? publishedClinics = const $CopyWithPlaceholder(),
    Object? pausedClinics = const $CopyWithPlaceholder(),
    Object? scheduledAppointments = const $CopyWithPlaceholder(),
    Object? checkedInAppointments = const $CopyWithPlaceholder(),
    Object? usageEventsLast24Hours = const $CopyWithPlaceholder(),
    Object? generatedAt = const $CopyWithPlaceholder(),
  }) {
    return PlatformOverview(
      registeredAccounts:
          registeredAccounts == const $CopyWithPlaceholder() ||
              registeredAccounts == null
          ? _value.registeredAccounts
          // ignore: cast_nullable_to_non_nullable
          : registeredAccounts as int,
      clinics: clinics == const $CopyWithPlaceholder() || clinics == null
          ? _value.clinics
          // ignore: cast_nullable_to_non_nullable
          : clinics as int,
      publishedClinics:
          publishedClinics == const $CopyWithPlaceholder() ||
              publishedClinics == null
          ? _value.publishedClinics
          // ignore: cast_nullable_to_non_nullable
          : publishedClinics as int,
      pausedClinics:
          pausedClinics == const $CopyWithPlaceholder() || pausedClinics == null
          ? _value.pausedClinics
          // ignore: cast_nullable_to_non_nullable
          : pausedClinics as int,
      scheduledAppointments:
          scheduledAppointments == const $CopyWithPlaceholder() ||
              scheduledAppointments == null
          ? _value.scheduledAppointments
          // ignore: cast_nullable_to_non_nullable
          : scheduledAppointments as int,
      checkedInAppointments:
          checkedInAppointments == const $CopyWithPlaceholder() ||
              checkedInAppointments == null
          ? _value.checkedInAppointments
          // ignore: cast_nullable_to_non_nullable
          : checkedInAppointments as int,
      usageEventsLast24Hours:
          usageEventsLast24Hours == const $CopyWithPlaceholder() ||
              usageEventsLast24Hours == null
          ? _value.usageEventsLast24Hours
          // ignore: cast_nullable_to_non_nullable
          : usageEventsLast24Hours as int,
      generatedAt:
          generatedAt == const $CopyWithPlaceholder() || generatedAt == null
          ? _value.generatedAt
          // ignore: cast_nullable_to_non_nullable
          : generatedAt as int,
    );
  }
}

extension $PlatformOverviewCopyWith on PlatformOverview {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformOverview.copyWith(...)` or `instanceOfPlatformOverview.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformOverviewCWProxy get copyWith => _$PlatformOverviewCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformOverview _$PlatformOverviewFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformOverview', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'registeredAccounts',
          'clinics',
          'publishedClinics',
          'pausedClinics',
          'scheduledAppointments',
          'checkedInAppointments',
          'usageEventsLast24Hours',
          'generatedAt',
        ],
      );
      final val = PlatformOverview(
        registeredAccounts: $checkedConvert(
          'registeredAccounts',
          (v) => (v as num).toInt(),
        ),
        clinics: $checkedConvert('clinics', (v) => (v as num).toInt()),
        publishedClinics: $checkedConvert(
          'publishedClinics',
          (v) => (v as num).toInt(),
        ),
        pausedClinics: $checkedConvert(
          'pausedClinics',
          (v) => (v as num).toInt(),
        ),
        scheduledAppointments: $checkedConvert(
          'scheduledAppointments',
          (v) => (v as num).toInt(),
        ),
        checkedInAppointments: $checkedConvert(
          'checkedInAppointments',
          (v) => (v as num).toInt(),
        ),
        usageEventsLast24Hours: $checkedConvert(
          'usageEventsLast24Hours',
          (v) => (v as num).toInt(),
        ),
        generatedAt: $checkedConvert('generatedAt', (v) => (v as num).toInt()),
      );
      return val;
    });

Map<String, dynamic> _$PlatformOverviewToJson(PlatformOverview instance) =>
    <String, dynamic>{
      'registeredAccounts': instance.registeredAccounts,
      'clinics': instance.clinics,
      'publishedClinics': instance.publishedClinics,
      'pausedClinics': instance.pausedClinics,
      'scheduledAppointments': instance.scheduledAppointments,
      'checkedInAppointments': instance.checkedInAppointments,
      'usageEventsLast24Hours': instance.usageEventsLast24Hours,
      'generatedAt': instance.generatedAt,
    };
