// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_queue_settings.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicQueueSettingsCWProxy {
  ClinicQueueSettings policy(ClinicQueueSettingsPolicyEnum policy);

  ClinicQueueSettings revision(int revision);

  ClinicQueueSettings canEdit(bool canEdit);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueSettings(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueSettings(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicQueueSettings call({
    ClinicQueueSettingsPolicyEnum policy,
    int revision,
    bool canEdit,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicQueueSettings.copyWith(...)` or call `instanceOfClinicQueueSettings.copyWith.fieldName(value)` for a single field.
class _$ClinicQueueSettingsCWProxyImpl implements _$ClinicQueueSettingsCWProxy {
  const _$ClinicQueueSettingsCWProxyImpl(this._value);

  final ClinicQueueSettings _value;

  @override
  ClinicQueueSettings policy(ClinicQueueSettingsPolicyEnum policy) =>
      call(policy: policy);

  @override
  ClinicQueueSettings revision(int revision) => call(revision: revision);

  @override
  ClinicQueueSettings canEdit(bool canEdit) => call(canEdit: canEdit);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueSettings(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueSettings(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicQueueSettings call({
    Object? policy = const $CopyWithPlaceholder(),
    Object? revision = const $CopyWithPlaceholder(),
    Object? canEdit = const $CopyWithPlaceholder(),
  }) {
    return ClinicQueueSettings(
      policy: policy == const $CopyWithPlaceholder() || policy == null
          ? _value.policy
          // ignore: cast_nullable_to_non_nullable
          : policy as ClinicQueueSettingsPolicyEnum,
      revision: revision == const $CopyWithPlaceholder() || revision == null
          ? _value.revision
          // ignore: cast_nullable_to_non_nullable
          : revision as int,
      canEdit: canEdit == const $CopyWithPlaceholder() || canEdit == null
          ? _value.canEdit
          // ignore: cast_nullable_to_non_nullable
          : canEdit as bool,
    );
  }
}

extension $ClinicQueueSettingsCopyWith on ClinicQueueSettings {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicQueueSettings.copyWith(...)` or `instanceOfClinicQueueSettings.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicQueueSettingsCWProxy get copyWith =>
      _$ClinicQueueSettingsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicQueueSettings _$ClinicQueueSettingsFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicQueueSettings', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['policy', 'revision', 'canEdit']);
      final val = ClinicQueueSettings(
        policy: $checkedConvert(
          'policy',
          (v) => $enumDecode(_$ClinicQueueSettingsPolicyEnumEnumMap, v),
        ),
        revision: $checkedConvert('revision', (v) => (v as num).toInt()),
        canEdit: $checkedConvert('canEdit', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$ClinicQueueSettingsToJson(
  ClinicQueueSettings instance,
) => <String, dynamic>{
  'policy': _$ClinicQueueSettingsPolicyEnumEnumMap[instance.policy]!,
  'revision': instance.revision,
  'canEdit': instance.canEdit,
};

const _$ClinicQueueSettingsPolicyEnumEnumMap = {
  ClinicQueueSettingsPolicyEnum.arrival: 'arrival',
  ClinicQueueSettingsPolicyEnum.managed: 'managed',
};
