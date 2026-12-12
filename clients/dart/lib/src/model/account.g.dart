// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'account.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AccountCWProxy {
  Account user(User user);

  Account clinics(List<ClinicMembership> clinics);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `Account(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// Account(...).copyWith(id: 12, name: "My name")
  /// ```
  Account call({User user, List<ClinicMembership> clinics});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAccount.copyWith(...)` or call `instanceOfAccount.copyWith.fieldName(value)` for a single field.
class _$AccountCWProxyImpl implements _$AccountCWProxy {
  const _$AccountCWProxyImpl(this._value);

  final Account _value;

  @override
  Account user(User user) => call(user: user);

  @override
  Account clinics(List<ClinicMembership> clinics) => call(clinics: clinics);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `Account(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// Account(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  Account call({
    Object? user = const $CopyWithPlaceholder(),
    Object? clinics = const $CopyWithPlaceholder(),
  }) {
    return Account(
      user: user == const $CopyWithPlaceholder() || user == null
          ? _value.user
          // ignore: cast_nullable_to_non_nullable
          : user as User,
      clinics: clinics == const $CopyWithPlaceholder() || clinics == null
          ? _value.clinics
          // ignore: cast_nullable_to_non_nullable
          : clinics as List<ClinicMembership>,
    );
  }
}

extension $AccountCopyWith on Account {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAccount.copyWith(...)` or `instanceOfAccount.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AccountCWProxy get copyWith => _$AccountCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

Account _$AccountFromJson(Map<String, dynamic> json) =>
    $checkedCreate('Account', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['user', 'clinics']);
      final val = Account(
        user: $checkedConvert(
          'user',
          (v) => User.fromJson(v as Map<String, dynamic>),
        ),
        clinics: $checkedConvert(
          'clinics',
          (v) => (v as List<dynamic>)
              .map((e) => ClinicMembership.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
      );
      return val;
    });

Map<String, dynamic> _$AccountToJson(Account instance) => <String, dynamic>{
  'user': instance.user.toJson(),
  'clinics': instance.clinics.map((e) => e.toJson()).toList(),
};
