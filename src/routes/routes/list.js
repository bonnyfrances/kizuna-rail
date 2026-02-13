import { getAllRoutes, getListOfRegions, getListOfSeasons, getRoutesByRegion, getRoutesBySeason, getRoutes } from '../../models/model.js';

export default async (req, res) => {
    const regions = await getListOfRegions();
    const seasons = await getListOfSeasons();

    // make routes an editable variable
    let routes = await getAllRoutes();

    // get region and season from query params
    const { region, season } = req.query;

    // if region is selected, filter routes to region
    if (region) {
        routes = routes.filter(route =>
          route.region.toLowerCase() === region.toLowerCase()
        );

        // we already have a function in the model to filter all routes by region so we can use that as well since this is the first filter being applied
        // routes = await getRoutesByRegion(region);
    }

    // if season is selected, filter routes based on season
    if (season) {
        routes = routes.filter(route =>
          route.bestSeason.toLowerCase() === season.toLowerCase()
        );
        
        // there is already a function the model to filter all routes by season but if we have region selected, we don't want to remove the region filtered results, which is what getRoutesBySeason will give us, so we have to filter the array based on its current state
    }

    res.render('routes/list', { 
        title: 'Scenic Train Routes',
        regions,
        routes,
        seasons
    });
};