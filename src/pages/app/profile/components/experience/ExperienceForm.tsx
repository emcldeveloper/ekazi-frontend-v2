import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import SearchSelect from "react-select";
import CreatableSelect from "react-select/creatable";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import {
  useCountries,
  useCompanies,
  useIndustries,
  usePositions,
  usePositionLevel,
  useRegions,
  useSalaryRanges,
  useExperienceType,
} from "@/hooks/universals";

import { toast } from "sonner";
import { getErrorMessage } from "@/utils/axios-helpers";
import type { ExperiencePayload } from "@/@types/profile/profile";
import type {
  Company,
  Country,
  ExperienceType,
  Industry,
  OptionType,
  Position,
  PositionLevel,
  Region,
  SalaryRange,
} from "@/@types/universals";
import RichTextEditor from "@/components/rich-text-editor";
import { useCreateExperience, useUpdateExperience } from "@/hooks/profile";

interface ExperienceFormProps {
  experience?: any;
  onLoadingChange?: (loading: boolean) => void;
}

const ExperienceForm = ({
  experience,
  onLoadingChange,
}: ExperienceFormProps) => {
  const [selectedEmployer, setSelectedEmployer] = useState<OptionType | null>(
    null,
  );

  const [selectedPosition, setSelectedPosition] = useState<OptionType | null>(
    null,
  );

  const [employerSearch, setEmployerSearch] = useState("");
  const [positionSearch, setPositionSearch] = useState("");
  const [industrySearch] = useState("");
  const [currentRole, setCurrentRole] = useState(() => !experience?.end_date);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm<ExperiencePayload>();

  const { mutate: createExperience, isPending: isCreating } =
    useCreateExperience();

  const { mutate: updateExperience, isPending: isUpdating } =
    useUpdateExperience();

  const isPending = isCreating || isUpdating;

  useEffect(() => {
    onLoadingChange?.(isPending);
  }, [isPending, onLoadingChange]);

  /* ---------------- Master data ---------------- */
  const { data: employers } = useCompanies({ search: employerSearch });
  const employerOptions =
    employers?.map((employer: Company) => ({
      value: employer.id,
      label: employer.name,
    })) ?? [];

  const { data: countries } = useCountries({});
  const countryOptions =
    countries?.map((country: Country) => ({
      value: country.id,
      label: country.name,
    })) ?? [];

  const selectedCountry = watch("country_id");

  const { data: regions } = useRegions({ countryId: selectedCountry });
  const regionOptions =
    regions?.map((region: Region) => ({
      value: region.id,
      label: region.name,
    })) ?? [];

  const { data: positions } = usePositions({ search: positionSearch });
  const positionOptions =
    positions?.map((position: Position) => ({
      value: position.id,
      label: position.name,
    })) ?? [];

  const { data: industries } = useIndustries({ search: industrySearch });
  const industryOptions =
    industries?.map((industry: Industry) => ({
      value: industry.id,
      label: industry.name,
    })) ?? [];

  const { data: positionLevels } = usePositionLevel();
  const levelsOptions =
    positionLevels?.map((level: PositionLevel) => ({
      value: level.id,
      label: level.name,
    })) ?? [];

  const { data: salaryRanges } = useSalaryRanges({});
  const rangesOptions =
    salaryRanges?.map((range: SalaryRange) => ({
      value: range.id,
      label: range.low.toLocaleString(),
    })) ?? [];

  const { data: experienceTypes } = useExperienceType();
  const typesOptions =
    experienceTypes?.map((type: ExperienceType) => ({
      value: type.id,
      label: type.name,
    })) ?? [];

  useEffect(() => {
    setCurrentRole(!experience?.end_date);
  }, [experience?.id, experience?.end_date]);

  // Pre fill
  useEffect(() => {
    if (!experience) return;

    setSelectedEmployer(
      experience.employer
        ? {
            value: experience.employer.id,
            label: experience.employer.name,
          }
        : null,
    );

    setSelectedPosition(
      experience.position
        ? {
            value: experience.position.id,
            label: experience.position.name,
          }
        : null,
    );

    reset({
      experience_type_id: experience?.experience_type.id,
      applicant_employer_id: experience?.employer.id,
      country_id: experience?.region.country.id,
      region_id: experience?.region.id,
      sub_location: experience?.sub_location,
      position_id: experience?.position.id,
      position_level_id: experience?.position_level.id,
      industry_id: experience?.industry.id,
      start_date: experience?.start_date,
      end_date: experience?.end_date,
      start_salary_id: experience?.start_salary.id,
      end_salary_id: experience?.end_salary.id,
      responsibility: experience?.responsibility,
      remark: experience?.remark,
    });
  }, [experience, reset]);

  /* ---------------- Submit ---------------- */
  const onSubmit = (data: ExperiencePayload) => {
    const { country_id, ...rest } = data;

    const payload = {
      ...rest,
      end_date: currentRole ? undefined : data.end_date,
    };

    if (experience) {
      updateExperience(
        { id: experience?.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Experience updated");
            reset();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createExperience(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Experience added successfully");
          reset();
        },
        onError: (err) => {
          toast.error(getErrorMessage(err));
        },
      });
    }
  };

  return (
    <form
      id="experience-form"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Experience type + Employer */}
      <FieldGroup className="grid grid-cols-1 sm:grid-cols-2">
        <Field>
          <FieldLabel>Experience Type *</FieldLabel>
          <Controller
            name="experience_type_id"
            control={control}
            rules={{
              required: "Experience is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={typesOptions}
                value={typesOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.experience_type_id && (
            <FieldError>{errors.experience_type_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Employer *</FieldLabel>

          <Controller
            name="applicant_employer_id"
            control={control}
            rules={{ required: "Employer is required" }}
            render={({ field }) => {
              const selectedOption =
                (selectedEmployer &&
                String(selectedEmployer.value) === String(field.value)
                  ? selectedEmployer
                  : null) ??
                employerOptions.find(
                  (option: OptionType) =>
                    String(option.value) === String(field.value),
                ) ??
                (experience?.employer?.id != null &&
                String(experience.employer.id) === String(field.value)
                  ? {
                      value: experience.employer.id,
                      label: experience.employer.name,
                    }
                  : null);

              return (
                <CreatableSelect
                  {...field}
                  isClearable
                  options={employerOptions}
                  value={selectedOption}
                  onChange={(option) => {
                    setSelectedEmployer(option);
                    field.onChange(option?.value ?? null);
                  }}
                  onInputChange={(inputValue, actionMeta) => {
                    if (actionMeta.action === "input-change") {
                      setEmployerSearch(inputValue);
                    }
                  }}
                  placeholder="Select or create employer"
                />
              );
            }}
          />

          {errors.applicant_employer_id && (
            <FieldError>{errors.applicant_employer_id.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {/* Location */}
      <FieldGroup className="grid grid-cols-1 sm:grid-cols-2">
        <Field>
          <FieldLabel>Country</FieldLabel>
          <Controller
            name="country_id"
            control={control}
            rules={{
              required: "Country is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={countryOptions}
                value={countryOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => {
                  field.onChange(option?.value ?? null);
                  setValue("region_id", null as unknown as number);
                }}
              />
            )}
          />
          {errors.country_id && (
            <FieldError>{errors.country_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Region *</FieldLabel>
          <Controller
            name="region_id"
            control={control}
            rules={{
              required: "Region is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                isDisabled={!selectedCountry}
                options={regionOptions}
                value={
                  regionOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.region_id && (
            <FieldError>{errors.region_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Sub Location *</FieldLabel>
          <Input
            placeholder="Sub location"
            {...register("sub_location", {
              required: "Sub location is required",
            })}
          />
          {errors.sub_location && (
            <FieldError>{errors.sub_location.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {/* Position */}
      <FieldGroup className="grid grid-cols-1 sm:grid-cols-2">
        <Field>
          <FieldLabel>Position *</FieldLabel>

          <Controller
            name="position_id"
            control={control}
            rules={{ required: "Position is required" }}
            render={({ field }) => {
              const selectedOption =
                (selectedPosition &&
                String(selectedPosition.value) === String(field.value)
                  ? selectedPosition
                  : null) ??
                positionOptions.find(
                  (option: OptionType) =>
                    String(option.value) === String(field.value),
                ) ??
                (experience?.position?.id != null &&
                String(experience.position.id) === String(field.value)
                  ? {
                      value: experience.position.id,
                      label: experience.position.name,
                    }
                  : null);

              return (
                <CreatableSelect
                  {...field}
                  isClearable
                  options={positionOptions}
                  value={selectedOption}
                  onChange={(option) => {
                    setSelectedPosition(option);
                    field.onChange(option?.value ?? null);
                  }}
                  onInputChange={(inputValue, actionMeta) => {
                    if (actionMeta.action === "input-change") {
                      setPositionSearch(inputValue);
                    }
                  }}
                  placeholder="Select or create position"
                />
              );
            }}
          />

          {errors.position_id && (
            <FieldError>{errors.position_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Position Level *</FieldLabel>
          <Controller
            name="position_level_id"
            control={control}
            rules={{
              required: "Level is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={levelsOptions}
                value={levelsOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.position_level_id && (
            <FieldError>{errors.position_level_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Industry *</FieldLabel>
          <Controller
            name="industry_id"
            control={control}
            rules={{
              required: "Industry is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={industryOptions}
                value={industryOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.industry_id && (
            <FieldError>{errors.industry_id.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {/* Dates */}
      <FieldGroup className="grid grid-cols-1 sm:grid-cols-2">
        <Field>
          <FieldLabel>Start Date *</FieldLabel>
          <Input
            type="date"
            {...register("start_date", { required: "Date is required" })}
          />
          {errors.start_date && (
            <FieldError>{errors.start_date.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>End Date *</FieldLabel>
          <Input type="date" disabled={currentRole} {...register("end_date")} />
        </Field>

        <Field orientation="horizontal">
          <Checkbox
            checked={currentRole}
            onCheckedChange={() => setCurrentRole((v) => !v)}
          />
          <FieldLabel className="text-sm">
            I am currently working in this role
          </FieldLabel>
        </Field>
      </FieldGroup>

      <FieldGroup className="grid grid-cols-1 sm:grid-cols-2">
        <Field>
          <FieldLabel>Start Salary Range *</FieldLabel>
          <Controller
            name="start_salary_id"
            control={control}
            rules={{
              required: "Salary is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={rangesOptions}
                value={rangesOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.start_salary_id && (
            <FieldError>{errors.start_salary_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>End Salary Range *</FieldLabel>
          <Controller
            name="end_salary_id"
            control={control}
            rules={{
              required: "Salary is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={rangesOptions}
                value={rangesOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.end_salary_id && (
            <FieldError>{errors.end_salary_id.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      <FieldGroup>
        <Field>
          <FieldLabel>Responsibilities</FieldLabel>

          <Controller
            name="responsibility"
            control={control}
            rules={{ required: "Responsibilities are required" }}
            render={({ field }) => (
              <RichTextEditor value={field.value} onChange={field.onChange} />
            )}
          />

          {errors.responsibility && (
            <FieldError>{errors.responsibility.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Reasons for leaving *</FieldLabel>
          <Textarea
            rows={3}
            placeholder="Reason for Leaving"
            {...register("remark", { required: "Remarks are required" })}
          />
          {errors.remark && <FieldError>{errors.remark.message}</FieldError>}
        </Field>
      </FieldGroup>
    </form>
  );
};

export default ExperienceForm;
