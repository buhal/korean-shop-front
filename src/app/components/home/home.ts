import { Component, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

import { Store } from "@ngxs/store";
import { Observable } from "rxjs";

import { Fashion6 } from "./fashion/fashion-6/fashion-6";

import { ThemeOptionService } from "../../shared/services/theme-option.service";
import { GetHomePageAction } from "../../shared/store/action/theme.action";
import { ThemeState } from "../../shared/store/state/theme.state";
import { log } from "console";

@Component({
  selector: "app-home",
  imports: [Fashion6],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class Home {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private themeOptionService = inject(ThemeOptionService);

  homePage$: Observable<object> = inject(Store).select(
    ThemeState.homePage,
  ) as Observable<object>;
  activeTheme$: Observable<string> = inject(Store).select(
    ThemeState.activeTheme,
  ) as Observable<string>;

  public theme: string;
  public homePage: any;

  constructor() {
    this.route.queryParams.subscribe((params) => {
      this.themeOptionService.preloader = true;
      this.activeTheme$.subscribe((theme) => {
        console.log(theme);
        this.theme = params["theme"] ? params["theme"] : theme;
        if (this.theme) {
          this.store
            .dispatch(
              new GetHomePageAction(params["theme"] ? params["theme"] : theme),
            )
            .subscribe((data: any) => {
              this.homePage = data.theme.homePage;
              this.themeOptionService.preloader = false;
            });
        }
      });
    });
  }
}
