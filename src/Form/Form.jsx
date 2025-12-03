import { useForm } from "react-hook-form";
const Form = () => {
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    reset,
    watch,
  } = useForm({
    mode: "onBlur",
  });
  const onSubmit = (data) => {
    alert("Успешно зарегистрировано");
    alert(JSON.stringify(data));
    reset();
  };
  const password = watch("password");
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>
            Имя пользователя:
            <input
              type="text"
              placeholder="Введите имя пользователя"
              {...register("name", {
                required: "Обязательное поле",
              })}
            />
          </label>
          <div style={{ height: 40 }}>
            {errors?.name && <p>{errors.name.message}</p>}
          </div>
        </div>

        <div>
          <label>
            email:
            <input
              type="email"
              placeholder="example@gmail.com"
              {...register("email", {
                required: "Обязательное поле",
              })}
            />
          </label>
          <div style={{ height: 40 }}>
            {errors?.email && <p>{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label>
            Пароль:
            <input
              type="password"
              placeholder="Введите пароль"
              {...register("password", {
                required: "Обязательное поле",
                minLength: {
                  value: 6,
                  message: "Минимальная длина 6 символов",
                },
                pattern: {
                  value: /.*[A-Z].*/,
                  message: "Должен содержать хотя бы одну заглавную букву",
                },
              })}
            />
          </label>
          <div style={{ height: 40 }}>
            {errors?.password && <p>{errors.password.message}</p>}
          </div>
        </div>

        <div>
          <label>Подтверждение пароля</label>
          <input
            type="password"
            placeholder="Подтвердите пароль"
            {...register("confirmPassword", {
              required: "Это обязательное поле",
              validate: (value) => value === password || "Пароли не совпадают",
            })}
          />
          <div style={{ height: 40 }}>
            {errors?.confirmPassword && <p>{errors.confirmPassword.message}</p>}
          </div>
        </div>

        <div>
          <label>
            Дата рождения:
            <input
              type="date"
              {...register("date", {
                required: "Обязательное поле",
                valueAsDate: true,
                validate: (value) => {
                  const today = new Date();
                  if (value > today) {
                    return "Введите корректную дату рождения";
                  }
                  return true;
                },
              })}
            />
          </label>
          <div style={{ height: 40 }}>
            {errors?.date && <p>{errors.date.message}</p>}
          </div>
        </div>

        <div>
          <label>
            Пол:
            <select {...register("sex", { required: "Это обязательное поле" })}>
              <option value="">Выберите пол</option>
              <option value="male">Мужчина</option>
              <option value="female">Женщина</option>
            </select>
          </label>
          <div style={{ height: 40 }}>
            {errors?.sex && <p>{errors.sex.message}</p>}
          </div>
        </div>
        <div>
          <label>
            Номер телефона:
            <input
              type="tel"
              placeholder="+375 (XX) XXX-XX-XX"
              {...register("phone", { required: "Это обязательное поле" })}
            />
          </label>
        </div>

        <input type="submit" disabled={!isValid} value={"Зарегистрироваться"} />
      </form>
    </div>
  );
};
export default Form;
